"use client";

import React from "react";
import Link from "next/link";
import {
  FaArrowDown,
  FaArrowRight,
  FaBook,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaRobot,
} from "react-icons/fa";
import PracticeSectionCards from "@/components/practice/PracticeSectionCards";
import "./practice.css";

const spaces = [
  {
    icon: FaCode,
    title: "Challenges",
    description: "Solve coding problems of varying difficulty levels.",
    detail: "Build confidence with algorithmic challenges, competitive programming, and real-world scenarios.",
    link: "/practice/first/question",
  },
  {
    icon: FaLaptopCode,
    title: "Dev Space",
    description: "Hands-on development challenges and projects.",
    detail: "Practice bug fixes, design challenges, component building, and interactive coding games.",
    link: "/practice/dev",
  },
  {
    icon: FaBook,
    title: "Interview Prep",
    description: "Prepare for technical interviews.",
    detail: "Revise core subjects, solve DSA problems, and get ready for placement interviews.",
    link: "/practice/interview",
  },
  {
    icon: FaDatabase,
    title: "DSA Space",
    description: "Data Structures and Algorithms.",
    detail: "Strengthen your fundamentals with visual learning and focused practice problems.",
    link: "/practice/dsa",
  },
  {
    icon: FaRobot,
    title: "ML Space",
    description: "Machine Learning and AI challenges.",
    detail: "Practice algorithms, data preprocessing, model training, and evaluation.",
    link: "/practice/ml",
  },
];

export default function Page() {
  return (
    <main className="practice-page min-h-screen w-full overflow-hidden">
      <section className="practice-hero relative flex min-h-[min(760px,92svh)] flex-col justify-center px-5 pb-20 pt-28 sm:px-8 lg:px-14">
        <Link
          href="/"
          className="absolute left-5 top-6 inline-flex items-center rounded-full border border-black/15 bg-black px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-black/80 sm:left-8 lg:left-14"
        >
          ← Back home
        </Link>

        <div className="mx-auto w-full max-w-6xl">
          <div className="max-w-4xl">
            <span className="mb-5 inline-flex items-center rounded-full border border-black/15 bg-white/35 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-black/70">
              Learn · Build · Practice
            </span>
            <h1 className="practice-header max-w-4xl text-4xl font-black leading-[1.04] tracking-tight text-black sm:text-5xl md:text-6xl lg:text-7xl">
              Master coding through practice and challenges.
            </h1>
            <p className="practice-p mt-6 max-w-2xl text-base leading-7 text-black/65 sm:text-lg sm:leading-8">
              A focused space to sharpen your skills. Explore coding challenges,
              build projects, and prepare for technical interviews at your own pace.
            </p>
            <div className="practice-p mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/practice/interview"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-[#1A1600] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-black sm:text-base"
              >
                Interview preparation <FaArrowRight />
              </Link>
              <Link
                href="/flexbox-game"
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl border border-black/20 bg-white/35 px-5 py-3 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-white/60 sm:text-base"
              >
                Learn Flexbox <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>

        <a
          href="#practice-spaces"
          aria-label="Explore practice spaces"
          className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-cyan-400 p-3 text-3xl text-black shadow-md transition hover:scale-105"
        >
          <FaArrowDown className="practice-emoji" />
        </a>
      </section>

      <section
        id="practice-spaces"
        className="practice-spaces min-h-screen bg-[#FFFCE6] px-5 py-16 sm:px-8 sm:py-20 lg:px-14"
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-2xl sm:mb-12">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-black/45">
              Pick your next step
            </p>
            <h2 className="practice-Hero-head text-3xl font-extrabold tracking-tight text-black sm:text-4xl lg:text-5xl">
              Practice Spaces
            </h2>
            <p className="practice-Hero-p mt-4 text-base leading-7 text-black/55 sm:text-lg">
              Choose a space and turn what you know into something you can do.
            </p>
          </div>

          <div className="practice-Hero-container grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {spaces.map((space) => (
              <PracticeSectionCards
                key={space.title}
                tag={space.icon}
                title={space.title}
                pTag={space.description}
                p2Tag={space.detail}
                link={space.link}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
