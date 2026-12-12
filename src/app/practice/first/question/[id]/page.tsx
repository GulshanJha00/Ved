"use client";

import React, { useEffect, useMemo, useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaArrowLeft, FaArrowRight, FaCheckCircle, FaChevronDown, FaChevronUp, FaLightbulb, FaPlay, FaRotateLeft } from "react-icons/fa";
import questions from "@/app/data/practice-box/questions.json";

type TestResult = {
  index: number;
  input: string;
  expected: string | null;
  actual: string;
  passed: boolean;
  status: string;
  error: string | null;
};
type Question = (typeof questions)[number];

const getLevel = (number: number) => {
  if (number <= 17) return { name: "Getting started", label: "Level 1", range: "01–17", topic: "Print, values & operators", color: "from-cyan-500 to-blue-500", tip: "Start by making the computer display something. Then experiment with numbers, text, variables and operators.", lesson: "print() displays information in the output. Text goes inside quotes, while numbers can be printed directly. A variable gives a value a name, and operators let you calculate with values.", example: 'name = "Ada"\\nprint("Hello,", name)\\nprint(2 + 3)' };
  if (number <= 30) return { name: "Thinking in code", label: "Level 2", range: "18–30", topic: "Input & decisions", color: "from-emerald-500 to-teal-500", tip: "Programs become interactive when they read input. Use if, elif and else to make decisions.", lesson: "input() reads text typed by the user. Convert it with int() when you need a whole number. An if/else statement chooses which block should run based on a condition.", example: 'age = int(input())\\nif age >= 18:\\n    print("Adult")\\nelse:\\n    print("Minor")' };
  if (number <= 36) return { name: "Building logic", label: "Level 3", range: "31–36", topic: "Loops & number logic", color: "from-violet-500 to-purple-500", tip: "Loops repeat work. Trace a few iterations on paper and pay attention to the starting and ending values.", lesson: "A for loop is useful when you know how many repetitions you need. range(1, n + 1) includes 1 through n. Update an accumulator such as total inside the loop.", example: 'n = int(input())\\ntotal = 0\\nfor number in range(1, n + 1):\\n    total += number\\nprint(total)' };
  if (number <= 40) return { name: "Reusable thinking", label: "Level 4", range: "37–40", topic: "Functions & algorithms", color: "from-orange-500 to-amber-500", tip: "Break a problem into a small function. Give it input, return a result, and test edge cases.", lesson: "A function packages logic under a name. Parameters receive values, and return sends a result back to the caller. Prefer returning a value over printing from inside reusable logic.", example: 'def add(a, b):\\n    return a + b\\n\\nx, y = map(int, input().split())\\nprint(add(x, y))' };
  if (number <= 44) return { name: "Working with text", label: "Level 5", range: "41–44", topic: "Strings", color: "from-pink-500 to-rose-500", tip: "Strings are sequences of characters. Think about empty text, spaces, case and repeated characters.", lesson: "A string is a sequence of characters. You can loop over it, compare it, change its case, and build a reversed version with slicing. Remember that spaces are characters too.", example: 'word = input()\\nprint(word.lower())\\nprint(word[::-1])' };
  return { name: "Handling collections", label: "Level 6", range: "45–50", topic: "Arrays & searching", color: "from-indigo-500 to-blue-600", tip: "Collections hold many values. Practice traversing them carefully and consider empty, single-item and duplicate-value cases.", lesson: "A Python list stores multiple values in order. Use a loop to visit each item. The first index is 0, and you can build totals, find a maximum, count values, or search for a target.", example: 'numbers = list(map(int, input().split()))\\nprint(sum(numbers))\\nprint(max(numbers))' };
};

const starterFor = (language: string) => {
  if (language === "javascript") return 'const fs = require("fs");\nconst input = fs.readFileSync(0, "utf8").trim();\n\n// Read the input and write your solution below.\n';
  if (language === "cpp") return '#include <bits/stdc++.h>\nusing namespace std;\n\nint main() {\n    // Read input and write your solution below.\n    return 0;\n}\n';
  return "# Read the input and write your solution below.\n";
};

const QuestionPage = () => {
  const params = useParams<{ id: string }>();
  const id = String(params?.id ?? "");
  const question = useMemo(() => questions.find((item) => String(item.number) === id), [id]) as Question | undefined;
  const level = getLevel(Number(id) || 1);
  const currentIndex = questions.findIndex((item) => String(item.number) === id);
  const previous = currentIndex > 0 ? questions[currentIndex - 1] : undefined;
  const next = currentIndex >= 0 && currentIndex < questions.length - 1 ? questions[currentIndex + 1] : undefined;

  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(starterFor("python"));
  const [fontSize, setFontSize] = useState(15);
  const [isRunning, setIsRunning] = useState(false);
  const [results, setResults] = useState<TestResult[]>([]);
  const [summary, setSummary] = useState("");
  const [runError, setRunError] = useState("");
  const [showHint, setShowHint] = useState(true);
  const [completed, setCompleted] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vedpad-completed");
      if (saved) setCompleted(JSON.parse(saved));
    } catch { /* Ignore malformed local progress. */ }
  }, []);

  useEffect(() => {
    if (!question) return;
    const key = `vedpad-draft-${question.number}-${language}`;
    const saved = localStorage.getItem(key);
    setCode(saved ?? starterFor(language));
    setResults([]);
    setSummary("");
    setRunError("");
  }, [question?.number, language]);

  useEffect(() => {
    if (question) localStorage.setItem(`vedpad-draft-${question.number}-${language}`, code);
  }, [code, language, question]);

  const runCode = async () => {
    if (!question || isRunning) return;
    setIsRunning(true);
    setResults([]);
    setRunError("");
    setSummary("");
    try {
      const response = await axios.post("/api/editor", {
        code,
        language,
        testCases: question.test_cases,
      });
      const data = response.data;
      if (data.error) throw new Error(data.error);
      setResults(data.testResults ?? []);
      setSummary(`${data.passed} / ${data.total} test cases passed`);
      if (data.allPassed) {
        const updated = Array.from(new Set([...completed, String(question.number)]));
        setCompleted(updated);
        localStorage.setItem("vedpad-completed", JSON.stringify(updated));
      }
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.error || error.message
        : error instanceof Error ? error.message : "Something went wrong while running your code.";
      setRunError(message);
    } finally {
      setIsRunning(false);
    }
  };

  if (!question) {
    return <main className="min-h-screen bg-slate-950 text-white grid place-items-center p-6"><div className="max-w-md text-center"><h1 className="text-3xl font-bold">Question not found</h1><p className="mt-3 text-slate-400">This lesson may have moved or the link is invalid.</p><Link href="/practice/first/question" className="inline-flex mt-6 rounded-xl bg-violet-600 px-5 py-3 font-semibold">Back to learning path</Link></div></main>;
  }

  return (
    <main className="min-h-screen bg-[#080d19] text-slate-100">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0b1220]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 py-3 md:px-6">
          <Link href="/practice/first/question" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"><FaArrowLeft /> Learning path</Link>
          <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex"><span className="rounded-full bg-violet-500/15 px-3 py-1 text-violet-300">{level.label}</span><span>{level.topic}</span></div>
          <div className="flex items-center gap-2"><span className="text-xs text-slate-400">{completed.length}/{questions.length} completed</span><div className="h-2 w-20 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-emerald-400" style={{ width: `${Math.min(100, completed.length / questions.length * 100)}%` }} /></div></div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-4 p-3 md:grid-cols-[minmax(320px,0.82fr)_minmax(0,1.5fr)] md:p-5 xl:gap-5">
        <aside className="space-y-4 md:sticky md:top-[76px] md:max-h-[calc(100vh-92px)] md:overflow-y-auto md:pr-1">
          <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5 shadow-xl">
            <div className="mb-4 flex items-center justify-between"><span className={`rounded-full bg-gradient-to-r ${level.color} px-3 py-1 text-xs font-bold text-white`}>{level.label} · {level.range}</span><span className="text-xs text-slate-500">Question {currentIndex + 1} of {questions.length}</span></div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">{level.topic}</p>
            <h1 className="mt-2 text-2xl font-bold leading-tight md:text-3xl">{question.number}. {question.text}</h1>
            <p className="mt-4 text-sm leading-6 text-slate-300">Read the task, understand the input and output, then write a solution. Your code is checked against every test case—not just the sample.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-900/80 p-3"><p className="text-xs text-slate-500">Test cases</p><p className="mt-1 text-xl font-bold">{question.test_cases.length}</p></div>
              <div className="rounded-xl bg-slate-900/80 p-3"><p className="text-xs text-slate-500">Difficulty</p><p className="mt-1 text-xl font-bold">{Number(id) <= 30 ? "Easy" : Number(id) <= 44 ? "Easy +" : "Medium"}</p></div>
            </div>
            <div className="mt-4 rounded-xl border border-violet-400/20 bg-violet-500/10 p-4">
              <button onClick={() => setShowHint(!showHint)} className="flex w-full items-center justify-between text-left text-sm font-semibold text-violet-200"><span className="inline-flex items-center gap-2"><FaLightbulb /> Learning tip</span>{showHint ? <FaChevronUp /> : <FaChevronDown />}</button>
              {showHint && <p className="mt-3 text-sm leading-6 text-slate-300">{level.tip}</p>}
            </div>
            <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/70 p-4"><h2 className="text-sm font-bold text-slate-100">Learn this concept first</h2><p className="mt-2 text-sm leading-6 text-slate-300">{level.lesson}</p><p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Python example</p><pre className="mt-2 overflow-x-auto rounded-lg bg-black/50 p-3 text-xs leading-5 text-cyan-200">{level.example}</pre></div>
            <div className="mt-4 rounded-xl bg-slate-900/80 p-4"><h2 className="text-sm font-bold text-slate-200">Expected output</h2><pre className="mt-2 whitespace-pre-wrap break-words text-sm text-emerald-300">{question.expected_output}</pre></div>
          </section>

          <section className="rounded-2xl border border-white/10 bg-[#111a2b] p-5">
            <div className="flex items-center justify-between"><h2 className="font-bold">Test cases</h2><span className="text-xs text-slate-500">All cases are checked on Run</span></div>
            <div className="mt-3 space-y-3">
              {question.test_cases.map((test, index) => {
                const result = results.find((item) => item.index === index + 1);
                return <div key={index} className="rounded-xl border border-white/10 bg-slate-950/70 p-3">
                  <div className="mb-2 flex items-center justify-between"><span className="text-xs font-bold text-slate-300">Case {index + 1}</span>{result && <span className={`text-xs font-bold ${result.passed ? "text-emerald-400" : "text-rose-400"}`}>{result.passed ? "Passed" : "Failed"}</span>}</div>
                  <p className="text-[11px] uppercase tracking-wider text-slate-500">Input</p><pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/40 p-2 text-xs text-cyan-200">{test.input || "(empty)"}</pre>
                  <p className="mt-2 text-[11px] uppercase tracking-wider text-slate-500">Expected output</p><pre className="mt-1 overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/40 p-2 text-xs text-emerald-200">{test.output || "(empty)"}</pre>
                  {result && !result.passed && result.actual !== "" && <><p className="mt-2 text-[11px] uppercase tracking-wider text-slate-500">Your output</p><pre className="mt-1 whitespace-pre-wrap rounded-lg bg-rose-950/30 p-2 text-xs text-rose-200">{result.actual}</pre></>}
                  {result?.error && <p className="mt-2 whitespace-pre-wrap text-xs text-rose-300">{result.error}</p>}
                </div>;
              })}
            </div>
            {summary && <div className={`mt-4 rounded-xl p-3 text-sm font-bold ${results.every((item) => item.passed) ? "bg-emerald-500/10 text-emerald-300" : "bg-amber-500/10 text-amber-200"}`}>{results.every((item) => item.passed) ? <FaCheckCircle className="mr-2 inline" /> : null}{summary}</div>}
            {runError && <div role="alert" className="mt-4 whitespace-pre-wrap rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-sm text-rose-200">{runError}</div>}
          </section>
        </aside>

        <section className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111a2b] shadow-2xl md:h-[calc(100vh-104px)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#151f32] px-4 py-3">
            <div><p className="font-bold">VedPad <span className="ml-1 text-xs font-normal text-slate-500">Online editor</span></p><p className="text-xs text-slate-500">Your code is saved in this browser</p></div>
            <div className="flex flex-wrap items-center gap-2">
              <select value={language} onChange={(event) => setLanguage(event.target.value)} className="rounded-lg border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none focus:border-violet-400"><option value="python">Python 3</option><option value="javascript">JavaScript</option><option value="cpp">C++</option></select>
              <button onClick={() => setFontSize((value) => Math.max(12, value - 1))} className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10" aria-label="Decrease font size">A−</button>
              <button onClick={() => setFontSize((value) => Math.min(22, value + 1))} className="rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10" aria-label="Increase font size">A+</button>
              <button onClick={() => setCode(starterFor(language))} className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10"><FaRotateLeft /> Reset</button>
              <button onClick={runCode} disabled={isRunning} className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:cursor-wait disabled:opacity-60"><FaPlay /> {isRunning ? "Running…" : "Run all tests"}</button>
            </div>
          </div>
          <div className="min-h-[380px] flex-1">
            <Editor height="100%" language={language} theme="vs-dark" value={code} onChange={(value) => setCode(value ?? "")} options={{ fontSize, minimap: { enabled: false }, automaticLayout: true, scrollBeyondLastLine: false, tabSize: 4, wordWrap: "on", padding: { top: 18 }, suggestOnTriggerCharacters: true, quickSuggestions: true, formatOnPaste: true, formatOnType: true }} />
          </div>
          <div className="border-t border-white/10 bg-[#0b1220] p-4">
            <div className="flex items-center justify-between gap-3"><h2 className="font-bold">Run results</h2><span className="text-xs text-slate-500">{isRunning ? "Executing test cases…" : results.length ? `${results.filter((item) => item.passed).length} passed · ${results.length} checked` : "Ready when you are"}</span></div>
            <div className="mt-3 min-h-16 rounded-xl bg-black/40 p-3 font-mono text-sm">
              {isRunning ? <p className="animate-pulse text-amber-300">Running your program against {question.test_cases.length} test cases…</p> : runError ? <p className="whitespace-pre-wrap text-rose-300">{runError}</p> : results.length ? <div className="flex flex-wrap gap-2">{results.map((item) => <span key={item.index} className={`rounded-lg px-3 py-2 text-xs font-bold ${item.passed ? "bg-emerald-500/15 text-emerald-300" : "bg-rose-500/15 text-rose-300"}`}>#{item.index} {item.passed ? "PASS" : item.status}</span>)}</div> : <p className="text-slate-500">Run your solution to see detailed results for each test case.</p>}
            </div>
          </div>
          <div className="flex items-center justify-between border-t border-white/10 bg-[#151f32] p-3">
            {previous ? <Link href={`/practice/first/question/${previous.number}`} className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-white/5"><FaArrowLeft /> Previous</Link> : <span />}
            {next ? <Link href={`/practice/first/question/${next.number}`} className="inline-flex items-center gap-2 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold hover:bg-violet-500">Next lesson <FaArrowRight /></Link> : <Link href="/practice/first/question" className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold hover:bg-emerald-500">Back to path <FaArrowRight /></Link>}
          </div>
        </section>
      </div>
    </main>
  );
};

export default QuestionPage;
