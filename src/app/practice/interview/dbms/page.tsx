"use client";
import { useEffect, useState } from "react";

type CheckedType = Record<string, boolean>;

const STORAGE_KEY = "dbms_checklist";

// ✅ FULL DATA
const DATA = [
  {
    title: "DBMS Fundamentals",
    items: [
      "What is DBMS vs RDBMS",
      "Types of DBMS",
      "3-Level Architecture",
      "Data Independence",
      "Schema vs Instance",
      "DDL, DML, DCL, TCL",
    ],
  },
  {
    title: "ER Model",
    items: [
      "Entity & Attributes",
      "Relationships (1:1, 1:N, M:N)",
      "Strong vs Weak Entity",
      "ER Diagram",
      "ER to Relational",
    ],
  },
  {
    title: "Keys",
    items: [
      "Super Key, Candidate Key, Primary Key",
      "Foreign Key",
      "Composite & Alternate Key",
      "Referential Integrity",
    ],
  },
  {
    title: "SQL",
    items: [
      "SELECT, WHERE, GROUP BY",
      "JOINs",
      "Subqueries",
      "Aggregate Functions",
      "Indexes",
      "Window Functions",
    ],
  },
  {
    title: "Normalization",
    items: [
      "1NF, 2NF, 3NF",
      "BCNF",
      "Functional Dependencies",
      "Anomalies",
      "Lossless Join",
    ],
  },
  {
    title: "Transactions",
    items: [
      "ACID Properties",
      "Transaction States",
      "Serializability",
      "Recoverability",
    ],
  },
  {
    title: "Concurrency",
    items: [
      "Locks (S/X)",
      "2PL",
      "Deadlocks",
      "Isolation Levels",
      "MVCC",
    ],
  },
  {
    title: "Indexing",
    items: [
      "B-Tree, B+ Tree",
      "Dense vs Sparse",
      "Hashing",
      "Index Trade-offs",
    ],
  },
];

export default function Page() {
  const [checked, setChecked] = useState<CheckedType>({});

  // load
  useEffect(() => {
    if (typeof window === "undefined") return;
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) setChecked(JSON.parse(data));
  }, []);

  // save
  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
  }, [checked]);

  const toggle = (item: string) => {
    setChecked((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  const markAll = (items: string[]) => {
    const updates: CheckedType = {};
    items.forEach((item) => {
      updates[item] = true;
    });
    setChecked((prev) => ({ ...prev, ...updates }));
  };

  const total = DATA.flatMap((t) => t.items).length;
  const done = Object.values(checked).filter(Boolean).length;
  const progress = Math.round((done / total) * 100);

  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080B16] px-4 pb-14 pt-8 text-white sm:px-7 sm:pt-12">
      <div className="mx-auto max-w-5xl">
        <a href="/practice/interview" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/[0.08] hover:text-white">
          <span aria-hidden="true">←</span> Interview subjects
        </a>
        <header className="mb-8 mt-10 sm:mb-10 sm:mt-12">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">Subject checklist</span>
              <h1 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl md:text-5xl">DBMS preparation</h1>
              <p className="mt-3 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">Track the concepts you have revised and steadily work through every topic.</p>
            </div>
            <div className="w-full rounded-2xl border border-white/10 bg-white/[0.04] p-4 sm:w-52">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-300">Your progress</span>
                <span className="font-bold tabular-nums text-violet-200">{progress}%</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                <div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-400 transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-2 text-xs text-slate-500">{done} of {total} concepts completed</p>
            </div>
          </div>
        </header>
        <div className="space-y-4">
          {DATA.map((topic) => {
            const topicDone = topic.items.filter((item) => checked[item]).length;
            const topicTotal = topic.items.length;
            const topicProgress = Math.round((topicDone / topicTotal) * 100);
            return (
              <section key={topic.title} className="rounded-2xl border border-white/[0.09] bg-[#111827] p-4 shadow-[0_10px_35px_rgba(0,0,0,0.15)] sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="text-lg font-bold text-white sm:text-xl">{topic.title}</h2>
                      <span className="rounded-full bg-violet-400/10 px-2.5 py-1 text-xs font-semibold text-violet-200">{topicDone}/{topicTotal} done</span>
                    </div>
                    <div className="mt-3 h-1.5 max-w-sm overflow-hidden rounded-full bg-slate-800">
                      <div className="h-full rounded-full bg-violet-400 transition-all duration-300" style={{ width: `${topicProgress}%` }} />
                    </div>
                  </div>
                  <button onClick={() => markAll(topic.items)} className="inline-flex min-h-9 shrink-0 items-center justify-center rounded-lg border border-violet-300/25 px-3 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-300">
                    Mark all complete
                  </button>
                </div>
                <ul className="mt-4 grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                  {topic.items.map((item) => (
                    <li key={item} className="border-t border-white/[0.06]">
                      <label className="flex min-h-12 cursor-pointer items-center gap-3 py-2 text-sm leading-5 text-slate-300 transition hover:text-white">
                        <input type="checkbox" checked={!!checked[item]} onChange={() => toggle(item)} className="h-4 w-4 shrink-0 cursor-pointer accent-violet-400" />
                        <span className={checked[item] ? "text-slate-500 line-through" : ""}>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
        <div className="mt-7 flex flex-col-reverse gap-3 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs leading-5 text-slate-500">Your checklist progress is saved on this device.</p>
          <button onClick={() => setChecked({})} className="inline-flex min-h-10 items-center justify-center rounded-lg border border-rose-400/25 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:bg-rose-400/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-rose-300">Reset progress</button>
        </div>
      </div>
    </main>
  );

}