import { NextRequest, NextResponse } from "next/server";
import axios from "axios";

type TestCase = { input: string; output?: string };
type Judge0Submission = {
  token: string;
  stdout: string | null;
  stderr: string | null;
  compile_output: string | null;
  message: string | null;
  status: { id: number; description: string };
};

const LANGUAGE_IDS: Record<string, number> = {
  python: 71,
  javascript: 63,
  cpp: 54,
  c: 50,
  java: 62,
};
const MAX_TEST_CASES = 20;
const MAX_CODE_LENGTH = 50_000;
const MAX_INPUT_LENGTH = 10_000;

const normalizeOutput = (value: string) =>
  value.replace(/\r\n/g, "\n").trim();

async function executeOne(code: string, languageId: number, stdin: string): Promise<Judge0Submission> {
  const apiUrl = process.env.JUDGE0_API_URI?.replace(/\/+$/, "");
  const apiKey = process.env.JUDGE0_API_KEY;
  if (!apiUrl || !apiKey) {
    throw new Error("Code runner is not configured. Please check the Judge0 environment variables.");
  }

  const headers = {
    "x-rapidapi-host": process.env.JUDGE0_API_HOST || "judge0-ce.p.rapidapi.com",
    "x-rapidapi-key": apiKey,
    "Content-Type": "application/json",
  };

  const created = await axios.post<{ token: string }>(
    `${apiUrl}/submissions?base64_encoded=false&wait=false`,
    { source_code: code, language_id: languageId, stdin },
    { headers, timeout: 15_000 }
  );

  if (!created.data?.token) throw new Error("Judge0 did not return a submission token.");

  for (let attempt = 0; attempt < 24; attempt += 1) {
    const response = await axios.get<Judge0Submission>(
      `${apiUrl}/submissions/${created.data.token}?base64_encoded=false&fields=stdout,stderr,compile_output,message,status,token`,
      { headers, timeout: 15_000 }
    );
    const result = response.data;
    if (result?.status?.id >= 3) return result;
    await new Promise((resolve) => setTimeout(resolve, 750));
  }
  throw new Error("Execution timed out while waiting for Judge0.");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const code = typeof body.code === "string" ? body.code : "";
    const language = typeof body.language === "string" ? body.language : "python";
    const languageId = LANGUAGE_IDS[language];

    if (!code.trim()) {
      return NextResponse.json({ error: "Write some code before running it." }, { status: 400 });
    }
    if (code.length > MAX_CODE_LENGTH) {
      return NextResponse.json({ error: "Code is too long. Keep it under 50,000 characters." }, { status: 413 });
    }
    if (!languageId) {
      return NextResponse.json({ error: "The selected language is not supported." }, { status: 400 });
    }

    const suppliedCases = Array.isArray(body.testCases) ? body.testCases : [{ input: "" }];
    if (suppliedCases.length === 0 || suppliedCases.length > MAX_TEST_CASES) {
      return NextResponse.json({ error: `Send between 1 and ${MAX_TEST_CASES} test cases.` }, { status: 400 });
    }

    const testCases: TestCase[] = suppliedCases.map((item: unknown) => {
      const candidate = item as Record<string, unknown>;
      if (typeof candidate?.input !== "string" || candidate.input.length > MAX_INPUT_LENGTH) {
        throw new Error("Each test case must contain an input string under 10,000 characters.");
      }
      return {
        input: candidate.input,
        ...(typeof candidate.output === "string" ? { output: candidate.output } : {}),
      };
    });

    const results = [];
    for (let index = 0; index < testCases.length; index += 1) {
      const test = testCases[index];
      const execution = await executeOne(code, languageId, test.input);
      const actual = execution.stdout ?? "";
      const expected = test.output;
      const passed = typeof expected === "string"
        ? execution.status.id === 3 && normalizeOutput(actual) === normalizeOutput(expected)
        : execution.status.id === 3;

      results.push({
        index: index + 1,
        input: test.input,
        expected: expected ?? null,
        actual,
        passed,
        status: execution.status.description,
        error: execution.compile_output || execution.stderr || execution.message || null,
      });

      if (execution.status.id !== 3 && execution.status.id !== 4) {
        // A compile/runtime error affects every remaining test; return clear results for those tests too.
        for (let remaining = index + 1; remaining < testCases.length; remaining += 1) {
          results.push({
            index: remaining + 1,
            input: testCases[remaining].input,
            expected: testCases[remaining].output ?? null,
            actual: "",
            passed: false,
            status: "Not run because an earlier test failed to execute",
            error: execution.compile_output || execution.stderr || execution.message || execution.status.description,
          });
        }
        break;
      }
    }

    const passedCount = results.filter((item) => item.passed).length;
    return NextResponse.json({
      message: passedCount === testCases.length ? "All test cases passed." : "Some test cases did not pass.",
      output: results[0]?.actual ?? "",
      testResults: results,
      passed: passedCount,
      total: testCases.length,
      allPassed: passedCount === testCases.length,
    });
  } catch (error) {
    const message = axios.isAxiosError(error)
      ? (typeof error.response?.data === "string" ? error.response.data : error.message)
      : error instanceof Error ? error.message : "Unknown execution error";
    console.error("Code execution failed:", message);
    return NextResponse.json({ error: message || "Unable to execute code." }, { status: 500 });
  }
}
