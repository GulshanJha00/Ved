"use client";

import Link from "next/link";
import {
  FaArrowRight,
  FaBookOpen,
  FaBrain,
  FaBriefcase,
  FaCheckCircle,
  FaCode,
  FaDatabase,
  FaFileAlt,
  FaLaptopCode,
  FaNetworkWired,
  FaRegLightbulb,
  FaUserTie,
} from "react-icons/fa";

const subjects = [
  {
    tag: "DSA",
    title: "Data Structures & Algorithms",
    description: "Practice arrays, strings, linked lists, trees, graphs, and dynamic programming.",
    detail: "Track a curated set of coding interview problems.",
    icon: FaCode,
    href: "/practice/interview/dsa",
    action: "Open problem list",
    accent: "from-blue-500/15 to-indigo-500/5",
  },
  {
    tag: "DBMS",
    title: "Database Management Systems",
    description: "Revise SQL, keys, normalization, indexing, and transactions.",
    detail: "Use the checklist to track concepts you have covered.",
    icon: FaDatabase,
    href: "/practice/interview/dbms",
    action: "Open DBMS checklist",
    accent: "from-violet-500/15 to-fuchsia-500/5",
  },
  {
    tag: "OS",
    title: "Operating Systems",
    description: "Processes, threads, CPU scheduling, memory, deadlocks, and synchronization.",
    detail: "Open complete notes, comparisons, interview questions, and practice tasks.",
    icon: FaLaptopCode,
    href: "/practice/interview/os",
    action: "Explore OS topics",
    accent: "from-sky-500/15 to-cyan-500/5",
  },
  {
    tag: "CN",
    title: "Computer Networks",
    description: "Understand networking layers, protocols, addressing, and web communication.",
    detail: "Study protocols, real request flows, interview questions, and standards.",
    icon: FaNetworkWired,
    href: "/practice/interview/cn",
    action: "Explore CN topics",
    accent: "from-emerald-500/15 to-teal-500/5",
  },
  {
    tag: "OOPS",
    title: "Object-Oriented Programming",
    description: "Learn OOP principles with practical examples in your preferred language.",
    detail: "Learn OOP principles, design trade-offs, examples, and common questions.",
    icon: FaBookOpen,
    href: "/practice/interview/oops",
    action: "Explore OOP topics",
    accent: "from-amber-500/15 to-orange-500/5",
  },
  {
    tag: "APTITUDE",
    title: "Aptitude & Reasoning",
    description: "Build speed in quantitative aptitude, logical reasoning, and verbal ability.",
    detail: "Prepare for the first screening round in campus placements.",
    icon: FaBrain,
    href: "#aptitude",
    action: "Explore aptitude topics",
    accent: "from-pink-500/15 to-rose-500/5",
  },
];

const revisionTracks = [
  {
    id: "operating-systems",
    label: "OS",
    title: "Operating Systems",
    topics: [
      "Process vs thread",
      "Process states and context switching",
      "CPU scheduling: FCFS, SJF, Priority, Round Robin",
      "Concurrency, race conditions, and critical sections",
      "Mutexes, semaphores, and monitors",
      "Deadlocks: conditions, prevention, and avoidance",
      "Paging, segmentation, and virtual memory",
      "Page replacement: FIFO, LRU, and Optimal",
    ],
  },
  {
    id: "computer-networks",
    label: "CN",
    title: "Computer Networks",
    topics: [
      "OSI and TCP/IP models",
      "TCP vs UDP and the three-way handshake",
      "HTTP, HTTPS, DNS, DHCP, and TLS",
      "IP addresses, subnetting, and CIDR",
      "MAC address, ARP, switches, and routers",
      "GET, POST, PUT, PATCH, and DELETE",
      "Cookies, sessions, and status codes",
      "How a browser loads a website",
    ],
  },
  {
    id: "oops",
    label: "OOP",
    title: "Object-Oriented Programming",
    topics: [
      "Classes, objects, and constructors",
      "Encapsulation and abstraction",
      "Inheritance and composition",
      "Compile-time vs runtime polymorphism",
      "Method overloading vs overriding",
      "Interfaces vs abstract classes",
      "Access modifiers and static members",
      "SOLID principles and common design patterns",
    ],
  },
  {
    id: "aptitude",
    label: "APTITUDE",
    title: "Aptitude & Reasoning",
    topics: [
      "Percentages, profit and loss, and ratios",
      "Averages, mixtures, and alligation",
      "Time and work; pipes and cisterns",
      "Speed, time, and distance",
      "Permutations, combinations, and probability",
      "Number series and data interpretation",
      "Logical puzzles, arrangements, and syllogisms",
      "Reading comprehension and verbal ability",
    ],
  },
];

const placementRounds = [
  {
    number: "01",
    title: "Online assessment",
    description: "Coding problems, aptitude, logical reasoning, and sometimes verbal ability.",
    tip: "Practise with a timer. Review accuracy and the questions you could not finish.",
  },
  {
    number: "02",
    title: "Technical interview",
    description: "DSA, CS fundamentals, language concepts, project discussions, and problem solving.",
    tip: "Explain your approach aloud, discuss complexity, and test edge cases.",
  },
  {
    number: "03",
    title: "Project deep dive",
    description: "Architecture, your contribution, trade-offs, debugging, and lessons learned.",
    tip: "Know every important decision in your own projects. Never claim work you did not do.",
  },
  {
    number: "04",
    title: "HR / managerial round",
    description: "Communication, teamwork, motivation, adaptability, and role expectations.",
    tip: "Use real examples and structure answers around the situation, action, and result.",
  },
];

const hrQuestions = [
  "Tell me about yourself.",
  "Walk me through a project you are proud of.",
  "What was the toughest bug or challenge you solved?",
  "Why do you want to join this company?",
  "What are your strengths and what are you improving?",
  "Tell me about a time you worked through a disagreement.",
  "What do you do when you do not know an answer?",
  "Where do you want to grow in the next few years?",
];

const resumeChecks = [
  "Keep it concise, readable, and ideally one page as a fresher.",
  "Write impact-focused bullets: action, technology, and measurable result.",
  "Add GitHub and live links only when the projects are presentable.",
  "Be ready to explain every technology and claim on the resume.",
  "Check spelling, dates, links, and consistent formatting.",
];

const projectChecks = [
  "Problem: What real problem does the project solve?",
  "Architecture: Explain the frontend, backend, database, and APIs.",
  "Ownership: Clearly state what you personally implemented.",
  "Trade-offs: Explain one technical decision and an alternative.",
  "Reliability: Discuss validation, errors, security, and edge cases.",
  "Learning: Share what you would improve with more time.",
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-7 max-w-2xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-violet-300">{eyebrow}</p>
      <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">{description}</p>
    </div>
  );
}

export default function InterviewPreparationPage() {
  return (
    <main className="min-h-screen w-full overflow-hidden bg-[#080B16] px-4 pb-20 pt-7 text-white sm:px-7 sm:pt-10 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/practice"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.08] hover:text-white"
        >
          <span aria-hidden="true">←</span> All practice spaces
        </Link>

        <header className="relative mt-8 overflow-hidden rounded-[2rem] border border-violet-300/15 bg-[radial-gradient(ellipse_at_top_right,_rgba(124,58,237,0.22),_transparent_48%),linear-gradient(135deg,#11172a,#0c1020_65%)] px-5 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-300" /> College placement toolkit
            </span>
            <h1 className="mt-6 text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Prepare with a plan.
              <span className="block text-violet-300">Walk in with confidence.</span>
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">
              One place to prepare for campus placements: strengthen CS fundamentals,
              practise coding, understand interview rounds, and get your resume and
              projects ready to discuss.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#technical-prep" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-violet-300 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-200">
                Start preparing <FaArrowRight />
              </a>
              <a href="#placement-roadmap" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">
                View placement roadmap
              </a>
            </div>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full border border-violet-300/10 sm:h-96 sm:w-96" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-4 -top-8 h-52 w-52 rounded-full border border-violet-300/10 sm:h-72 sm:w-72" />
        </header>

        <section id="technical-prep" className="scroll-mt-8 pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Build your foundation"
            title="Technical preparation"
            description="Start with the subjects that appear frequently in fresher interviews. Open a tracker where available, or jump to a focused revision outline."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {subjects.map((subject) => {
              const Icon = subject.icon;
              return (
                <article key={subject.tag} className={`group flex min-h-[250px] flex-col rounded-2xl border border-white/[0.09] bg-gradient-to-br ${subject.accent} p-5 shadow-[0_12px_40px_rgba(0,0,0,0.16)] transition duration-300 hover:-translate-y-1 hover:border-violet-300/30 sm:p-6`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-xl text-violet-200">
                      <Icon aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-white/10 bg-black/15 px-3 py-1 text-[11px] font-bold tracking-[0.14em] text-slate-300">{subject.tag}</span>
                  </div>
                  <h3 className="mt-6 text-xl font-bold leading-snug text-white">{subject.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{subject.description}</p>
                  <p className="mt-2 text-xs leading-5 text-slate-400">{subject.detail}</p>
                  <div className="mt-auto pt-6">
                    <Link href={subject.href} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-slate-950 transition hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-300">
                      {subject.action} <FaArrowRight className="transition group-hover:translate-x-1" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Revise with direction"
            title="Core subject revision map"
            description="Use these topic lists as a checklist while studying. Focus on understanding, examples, and explaining each concept in your own words."
          />
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {revisionTracks.map((track) => (
              <article id={track.id} key={track.id} className="scroll-mt-8 rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-violet-300">{track.label} revision</p>
                    <h3 className="mt-1 text-xl font-bold text-white">{track.title}</h3>
                  </div>
                  <FaBookOpen className="shrink-0 text-2xl text-slate-500" aria-hidden="true" />
                </div>
                <ul className="grid grid-cols-1 gap-x-5 sm:grid-cols-2">
                  {track.topics.map((topic) => (
                    <li key={topic} className="flex gap-2 border-t border-white/[0.06] py-3 text-sm leading-5 text-slate-300">
                      <FaCheckCircle className="mt-0.5 shrink-0 text-xs text-violet-300/70" aria-hidden="true" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="placement-roadmap" className="scroll-mt-8 pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Know what comes next"
            title="How placement rounds usually work"
            description="The exact process varies by company, but this is a useful preparation sequence for many college hiring drives."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {placementRounds.map((round) => (
              <article key={round.number} className="rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-300/10 text-sm font-black text-violet-200">{round.number}</span>
                  <div>
                    <h3 className="text-lg font-bold text-white">{round.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-400">{round.description}</p>
                    <p className="mt-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3 text-xs leading-5 text-slate-300">
                      <span className="font-bold text-violet-200">Preparation tip: </span>{round.tip}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 pt-16 lg:grid-cols-2 sm:pt-20">
          <article id="resume-prep" className="scroll-mt-8 rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-400/10 text-xl text-sky-300"><FaFileAlt aria-hidden="true" /></div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-sky-300">Before you apply</p>
                <h2 className="text-xl font-bold text-white">Resume checklist</h2>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {resumeChecks.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300"><FaCheckCircle className="mt-1 shrink-0 text-xs text-sky-300" />{item}</li>)}
            </ul>
          </article>

          <article id="project-prep" className="scroll-mt-8 rounded-2xl border border-white/[0.09] bg-[#111827] p-5 sm:p-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400/10 text-xl text-emerald-300"><FaBriefcase aria-hidden="true" /></div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-300">Show what you can build</p>
                <h2 className="text-xl font-bold text-white">Project discussion prep</h2>
              </div>
            </div>
            <ul className="mt-5 space-y-3">
              {projectChecks.map((item) => <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300"><FaCheckCircle className="mt-1 shrink-0 text-xs text-emerald-300" />{item}</li>)}
            </ul>
          </article>
        </section>

        <section id="hr-prep" className="scroll-mt-8 pt-16 sm:pt-20">
          <div className="rounded-2xl border border-white/[0.09] bg-[linear-gradient(120deg,rgba(124,58,237,0.12),rgba(17,24,39,0.95)_45%)] p-5 sm:p-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
              <div className="max-w-xs">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-300/10 text-xl text-violet-200"><FaUserTie aria-hidden="true" /></div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-violet-300">Communicate clearly</p>
                <h2 className="mt-2 text-2xl font-black text-white">HR interview practice</h2>
                <p className="mt-3 text-sm leading-6 text-slate-400">Draft honest answers, add a real example, and practise saying them naturally instead of memorising scripts.</p>
              </div>
              <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2">
                {hrQuestions.map((question, index) => (
                  <div key={question} className="flex gap-3 rounded-xl border border-white/[0.07] bg-black/15 p-4">
                    <span className="text-xs font-bold tabular-nums text-violet-300">{String(index + 1).padStart(2, "0")}</span>
                    <p className="text-sm leading-6 text-slate-200">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="pt-16 sm:pt-20">
          <SectionHeading
            eyebrow="Keep learning"
            title="Useful practice resources"
            description="A few trusted starting points to continue practising outside this preparation hub."
          />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { title: "LeetCode", detail: "Coding interview problems", href: "https://leetcode.com/problemset/" },
              { title: "GeeksforGeeks", detail: "CS subjects and interview practice", href: "https://www.geeksforgeeks.org/" },
              { title: "SQLBolt", detail: "Interactive SQL lessons", href: "https://sqlbolt.com/" },
              { title: "Roadmap.sh", detail: "Developer learning roadmaps", href: "https://roadmap.sh/" },
            ].map((resource) => (
              <a key={resource.title} href={resource.href} target="_blank" rel="noreferrer" className="group rounded-xl border border-white/[0.09] bg-[#111827] p-4 transition hover:-translate-y-0.5 hover:border-violet-300/30">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-bold text-white">{resource.title}</h3>
                  <FaArrowRight className="text-xs text-slate-500 transition group-hover:translate-x-1 group-hover:text-violet-300" />
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-400">{resource.detail}</p>
              </a>
            ))}
          </div>
        </section>

        <footer className="mt-16 rounded-2xl border border-violet-300/15 bg-violet-300/[0.06] p-6 text-center sm:p-8">
          <FaRegLightbulb className="mx-auto text-2xl text-violet-200" aria-hidden="true" />
          <h2 className="mt-3 text-xl font-bold text-white sm:text-2xl">Consistency beats last-minute preparation.</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-400">Pick one topic, practise it actively, and explain what you learned without looking at your notes.</p>
          <a href="#technical-prep" className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-violet-100">
            Back to technical prep <FaArrowRight />
          </a>
        </footer>
      </div>
    </main>
  );
}
