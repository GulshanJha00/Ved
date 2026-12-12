"use client";

import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";
import questions from "@/app/data/practice-box/questions.json";

const levels = [
  { id: 1, title: "Start coding", subtitle: "Print, variables & operators", range: "1–17", from: 1, to: 17, color: "border-cyan-400/30 bg-cyan-400/10", accent: "text-cyan-300", icon: "01" },
  { id: 2, title: "Make decisions", subtitle: "Input, conditions & comparisons", range: "18–30", from: 18, to: 30, color: "border-emerald-400/30 bg-emerald-400/10", accent: "text-emerald-300", icon: "02" },
  { id: 3, title: "Build logic", subtitle: "Loops & number problems", range: "31–36", from: 31, to: 36, color: "border-violet-400/30 bg-violet-400/10", accent: "text-violet-300", icon: "03" },
  { id: 4, title: "Write reusable code", subtitle: "Functions & algorithms", range: "37–40", from: 37, to: 40, color: "border-orange-400/30 bg-orange-400/10", accent: "text-orange-300", icon: "04" },
  { id: 5, title: "Master strings", subtitle: "Text processing", range: "41–44", from: 41, to: 44, color: "border-pink-400/30 bg-pink-400/10", accent: "text-pink-300", icon: "05" },
  { id: 6, title: "Work with arrays", subtitle: "Collections & searching", range: "45–50", from: 45, to: 50, color: "border-indigo-400/30 bg-indigo-400/10", accent: "text-indigo-300", icon: "06" },
];

const QuestionBox = () => {
  const [completed, setCompleted] = useState<string[]>([]);
  const [activeLevel, setActiveLevel] = useState(1);
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vedpad-completed");
      if (saved) setCompleted(JSON.parse(saved));
    } catch { /* Ignore malformed local progress. */ }
  }, []);

  const filtered = useMemo(() => questions.filter((question) => {
    const matchesSearch = question.text.toLowerCase().includes(search.toLowerCase()) || String(question.number).includes(search);
    const matchesLevel = showAll || (question.number >= levels[activeLevel - 1].from && question.number <= levels[activeLevel - 1].to);
    return matchesSearch && matchesLevel;
  }), [activeLevel, search, showAll]);

  const progress = Math.round((completed.length / questions.length) * 100);

  return (
    <div className="w-full max-w-6xl space-y-6 text-white">
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#111a2b] p-6 shadow-2xl md:p-8">
        <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="relative">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-3 py-1 text-xs font-semibold text-violet-200">VEDPAD · PYTHON LEARNING PATH</div>
          <h2 className="mt-4 max-w-3xl text-3xl font-black leading-tight md:text-5xl">Learn to code. <span className="text-violet-300">One problem at a time.</span></h2>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-300 md:text-base">Never written a program before? Start at Level 1. Each level introduces a new idea, gives you a small challenge, and checks your solution against multiple test cases.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-slate-400">Guided levels</p><p className="mt-1 text-2xl font-bold">06</p></div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-slate-400">Practice questions</p><p className="mt-1 text-2xl font-bold">{questions.length}</p></div>
            <div className="rounded-2xl border border-white/10 bg-black/20 p-4"><p className="text-xs text-slate-400">Your progress</p><p className="mt-1 text-2xl font-bold">{completed.length}/{questions.length}</p></div>
          </div>
          <div className="mt-5"><div className="mb-2 flex justify-between text-xs text-slate-400"><span>Learning progress</span><span>{progress}%</span></div><div className="h-2 overflow-hidden rounded-full bg-slate-700"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 transition-all" style={{ width: `${progress}%` }} /></div></div>
        </div>
      </section>

      <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {levels.map((level) => {
          const count = questions.filter((q) => q.number >= level.from && q.number <= level.to).length;
          const done = completed.filter((id) => Number(id) >= level.from && Number(id) <= level.to).length;
          return <button key={level.id} onClick={() => { setActiveLevel(level.id); setShowAll(false); }} className={`rounded-2xl border p-4 text-left transition hover:-translate-y-0.5 hover:border-white/30 ${activeLevel === level.id && !showAll ? level.color : "border-white/10 bg-[#111a2b]"}`}>
            <div className="flex items-center justify-between"><span className={`text-xs font-black tracking-widest ${level.accent}`}>LEVEL {level.icon}</span><span className="text-xs text-slate-400">{level.range}</span></div>
            <h3 className="mt-3 text-lg font-bold">{level.title}</h3><p className="mt-1 text-sm text-slate-400">{level.subtitle}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-slate-400"><span>{count} lessons</span><span>{done}/{count} completed</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-700"><div className={`h-full rounded-full ${level.accent.replace("text-", "bg-")}`} style={{ width: `${count ? done / count * 100 : 0}%` }} /></div>
          </button>;
        })}
      </section>

      <section className="overflow-hidden rounded-3xl border border-white/10 bg-[#111a2b]">
        <div className="flex flex-col gap-4 border-b border-white/10 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">{showAll ? "Complete curriculum" : `Level ${activeLevel}`}</p><h2 className="mt-1 text-xl font-bold">{showAll ? "All practice questions" : levels[activeLevel - 1].title}</h2></div>
          <div className="flex flex-wrap gap-2"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search a lesson…" className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950 px-3 py-2 text-sm outline-none placeholder:text-slate-500 focus:border-violet-400 sm:w-52" /><button onClick={() => setShowAll(!showAll)} className="rounded-xl border border-white/10 px-3 py-2 text-xs font-semibold hover:bg-white/5">{showAll ? "Show level" : "View all"}</button></div>
        </div>
        <div className="divide-y divide-white/5">
          {filtered.map((question) => {
            const done = completed.includes(String(question.number));
            return <div key={question.number} className="flex items-center gap-3 p-4 transition hover:bg-white/[0.03] sm:px-5">
              <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold ${done ? "bg-emerald-500/15 text-emerald-300" : "bg-slate-800 text-slate-300"}`}>{done ? "✓" : String(question.number).padStart(2, "0")}</div>
              <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold text-slate-100">{question.text}</h3><p className="mt-1 text-xs text-slate-500">{question.test_cases.length} test cases · {question.number <= 30 ? "Beginner" : question.number <= 44 ? "Easy +" : "Medium"}</p></div>
              <Link href={`/practice/first/question/${question.number}`} className="shrink-0 rounded-xl bg-violet-600 px-3 py-2 text-xs font-bold text-white transition hover:bg-violet-500">{done ? "Practice again" : "Start"} <span aria-hidden>→</span></Link>
            </div>;
          })}
          {filtered.length === 0 && <p className="p-8 text-center text-sm text-slate-400">No lessons match that search.</p>}
        </div>
      </section>
      <p className="text-center text-xs text-slate-500">Tip: Follow the levels in order if you are new to programming. You can revisit any lesson whenever you like.</p>
    </div>
  );
};

export default QuestionBox;
