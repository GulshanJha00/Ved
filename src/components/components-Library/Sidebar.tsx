"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
const groups = [
 { label: "Getting Started", items: [["Introduction","/practice/dev/component-library/introduction"]] },
 { label: "Core Components", items: [["Alerts","alerts"],["Badges","badges"],["Buttons","buttons"],["Cards","cards"],["Forms","forms"],["Modals","modals"],["Navigation","navigations"],["Tables","tables"]].map(([n,s]) => [n,"/practice/dev/component-library/categories/"+s]) },
 { label: "More Components", items: [["Accordions","accordions"],["Avatars","avatars"],["Dropdowns","dropdowns"],["Loaders","loaders"],["Pricing","pricing"],["Progress Bars","progress"],["Skeletons","skeletons"],["Stats & Metrics","stats"],["Testimonials","testimonials"],["Tooltips","tooltips"]].map(([n,s]) => [n,"/practice/dev/component-library/categories/"+s]) }
];
export default function Sidebar() {
 const [isOpen,setIsOpen] = useState(false);
 return <>
  <button aria-label="Toggle component navigation" className="fixed right-4 top-4 z-[60] rounded-lg bg-slate-900 p-2 text-white shadow-lg md:hidden" onClick={() => setIsOpen(!isOpen)}>{isOpen ? <FiX size={20}/> : <FiMenu size={20}/>}</button>
  <aside className={"fixed inset-y-0 left-0 z-50 w-64 overflow-y-auto border-r border-sky-300 bg-[#69DDFF] px-4 pb-8 pt-16 transition-transform duration-300 md:sticky md:top-0 md:h-screen md:shrink-0 md:translate-x-0 " + (isOpen ? "translate-x-0" : "-translate-x-full")}>
   <Link href="/practice/dev/component-library" className="mb-6 block text-xl font-extrabold text-slate-900">NIEVed UI Kit</Link>
   {groups.map(group => <section key={group.label} className="mb-6"><h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-700/70">{group.label}</h2><nav className="flex flex-col gap-1">{group.items.map(([name,href]) => <Link key={href} href={href} onClick={() => setIsOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-white/60 hover:text-slate-950">{name}</Link>)}</nav></section>)}
  </aside>
  {isOpen && <button aria-label="Close navigation" className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setIsOpen(false)}/>}
 </>;
}
