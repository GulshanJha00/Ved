"use client";
import React from "react";
import Link from "next/link";
import QuestionBox from "@/components/questionBox/QuestionBox";

const Page = () => (
  <main className="min-h-screen bg-[#080d19] px-4 py-10 text-white md:px-8 md:py-14">
    <div className="mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link href="/practice/first" className="text-sm font-semibold text-slate-400 transition hover:text-white">← Back to VedPad</Link>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">Interactive coding practice</span>
      </div>
      <QuestionBox />
    </div>
  </main>
);

export default Page;
