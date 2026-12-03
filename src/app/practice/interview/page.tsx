"use client";

import Link from "next/link";
import { FaArrowRight, FaBookOpen, FaCode, FaDatabase, FaLaptopCode, FaNetworkWired, FaBrain } from "react-icons/fa";

const topics = [
  { tag: "DBMS", title: "Database Management Systems", description: "Master SQL, ER diagrams, keys, normalization, and transactions.", detail: "Build a strong database foundation for technical interviews.", icon: FaDatabase, link: "/practice/interview/dbms", accent: "from-violet-500/15 to-fuchsia-500/5" },
  { tag: "OS", title: "Operating Systems", description: "Understand processes, memory management, and scheduling.", detail: "Get comfortable explaining the concepts behind an operating system.", icon: FaLaptopCode, link: "/practice/interview/os", accent: "from-sky-500/15 to-cyan-500/5" },
  { tag: "CN", title: "Computer Networks", description: "Learn protocols, network layers, and IP addressing.", detail: "Prepare for networking fundamentals and common interview questions.", icon: FaNetworkWired, link: "/practice/interview/cn", accent: "from-emerald-500/15 to-teal-500/5" },
  { tag: "OOPs", title: "Object-Oriented Programming", description: "Strengthen the four pillars of OOP in C++ and Java.", detail: "Practice clear explanations with practical examples.", icon: FaBookOpen, link: "/practice/interview/oops", accent: "from-amber-500/15 to-orange-500/5" },
  { tag: "DSA", title: "Data Structures & Algorithms", description: "Work through arrays, trees, graphs, and dynamic programming.", detail: "Build problem-solving consistency with a curated question set.", icon: FaCode, link: "/practice/interview/dsa", accent: "from-blue-500/15 to-indigo-500/5" },
  { tag: "APTITUDE", title: "Aptitude & Reasoning", description: "Practice quantitative aptitude and logical reasoning.", detail: "Sharpen the skills commonly tested in placement assessments.", icon: FaBrain, link: "/practice/interview/aptitude", accent: "from-pink-500/15 to-rose-500/5" },
];

export default function PracticePage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080B16] px-4 pb-16 pt-7 text-white sm:px-7 sm:pt-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link href="/practice" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white">
          <span aria-hidden="true">←</span> All practice spaces
        </Link>

        <header className="mx-auto mb-10 mt-12 max-w-3xl text-center sm:mb-14 sm:mt-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-200">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-300" /> Placement preparation
          </span>
          <h1 className="mt-5 text-3xl font-black tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
            Technical Interview <span className="text-violet-300">Prep</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base sm:leading-8">
            Prepare one concept at a time. Choose a subject, revise the fundamentals,
            and build the confidence to explain what you know.
          </p>
        </header>

        <section aria-label="Interview preparation subjects" className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {topics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <article key={topic.tag} className={`group relative flex min-h-[250px] flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-br ${topic.accent} p-5 shadow-[0_12px_40px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 hover:shadow-[0_18px_50px_rgba(0,0,0,0.28)] sm:p-6`}>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-xl text-violet-200">
                    <Icon aria-hidden="true" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-black/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-slate-300">{topic.tag}</span>
                </div>
                <h2 className="mt-6 text-xl font-bold leading-snug text-white sm:text-2xl">{topic.title}</h2>
                <p className="mt-3 text-sm leading-6 text-slate-300">{topic.description}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">{topic.detail}</p>
                <div className="mt-auto pt-6">
                  <Link href={topic.link} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300">
                    Start practicing <FaArrowRight className="transition group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>
      </div>
    </main>
  );
}
