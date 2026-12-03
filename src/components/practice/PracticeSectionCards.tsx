import React from "react";
import Link from "next/link";
import { IconType } from "react-icons/lib";

interface CardProps {
  tag: IconType;
  title: string;
  pTag: string;
  p2Tag: string;
  link: string;
}

const PracticeSectionCards: React.FC<CardProps> = ({ tag: Tag, title, pTag, p2Tag, link }) => {
  return (
    <article className="flex h-full min-h-[18rem] w-full flex-col gap-3 rounded-2xl border border-slate-900/10 bg-[#a8e7ff] p-5 shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-6">
      <div className="mb-1 flex items-center gap-3 text-2xl font-bold leading-tight text-slate-950 sm:text-3xl">
        <Tag className="shrink-0 text-2xl sm:text-3xl" aria-hidden="true" />
        <h3>{title}</h3>
      </div>
      <p className="text-sm font-semibold leading-6 text-slate-800 sm:text-base">{pTag}</p>
      <p className="text-sm leading-6 text-slate-700">{p2Tag}</p>
      <Link
        href={link}
        className="mt-auto inline-flex min-h-10 w-fit items-center justify-center rounded-lg bg-[#1A1600] px-4 py-2 text-sm font-semibold text-white transition hover:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
      >
        Explore challenges <span aria-hidden="true" className="ml-2">→</span>
      </Link>
    </article>
  );
};

export default PracticeSectionCards;
