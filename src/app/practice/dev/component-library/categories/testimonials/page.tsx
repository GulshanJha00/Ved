"use client";
import Sidebar from "@/components/components-Library/Sidebar";
import ExtraComponentGallery from "../../shared/ExtraComponentGallery";
export default function Page() { return <div className="flex min-h-screen w-full bg-[#e7f7db]"><Sidebar /><div className="min-w-0 flex-1"><ExtraComponentGallery category="testimonials" /></div></div>; }
