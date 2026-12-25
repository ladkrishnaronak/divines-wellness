"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { dateAndMode, title } from "./content";

// Figma "Workshop / Banner": home page link to the workshop, under the language bar.
export default function WorkshopBanner() {
  const { lang, t } = useLang();

  return (
    <Link
      href="/thyroid-workshop"
      className="flex w-full items-center gap-3.5 bg-[#3d3326] px-4 py-3.5 text-white transition-colors hover:bg-[#2a1f19] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#f5c442]"
    >
      <img
        src="/images/workshop/meditation.jpg"
        alt=""
        className="size-[68px] shrink-0 rounded-[14px] object-cover object-[50%_40%]"
      />
      <span className="flex flex-1 flex-col gap-1">
        <strong className="text-lg font-bold leading-6">{t(title)}</strong>
        <span className={`font-semibold leading-[22px] text-[#fffdf8] ${lang === "hi" ? "text-sm" : "text-[15px]"}`}>
          {t(dateAndMode)}
        </span>
      </span>
      <ArrowRight size={24} strokeWidth={2.5} className="shrink-0 text-[#f5c442]" aria-hidden="true" />
    </Link>
  );
}
