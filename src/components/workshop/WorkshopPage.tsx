"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  Calendar,
  ChevronDown,
  CircleCheck,
  CirclePlay,
  Clock,
  Globe,
  ListChecks,
  Monitor,
  createLucideIcon,
} from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import * as c from "./content";

// Thyroid Management Workshop page. Matches Figma "Thyroid Workshop"
// (W01 / W02, English and Hindi) in "Divines Wellness Program Landing Page".

// Photo behind the Registration card. Put the file in public/images/workshop/
// and set its path here; the dark overlay for the white heading is added with it.
const REGISTRATION_PHOTO: string | null = null;

// Journal icon exactly as drawn in Figma (icon / journal).
const Journal = createLucideIcon("journal", [
  ["rect", { x: "4", y: "3", width: "16", height: "18", rx: "2", key: "cover" }],
  ["path", { d: "M8 3v18M12 8h4M12 12h4", key: "lines" }],
]);

const bonusIcons = [CirclePlay, BookOpen, ListChecks, Journal];

function Heading({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { lang } = useLang();
  return (
    <h2 className={`text-2xl font-bold ${lang === "hi" ? "leading-[1.4]" : "leading-[1.25]"} ${className || "text-[#1a140f]"}`}>
      {children}
    </h2>
  );
}

function Detail({ icon: Icon, title, text }: { icon: typeof Calendar; title: string; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={20} strokeWidth={1.75} className="shrink-0 text-[#8b4e0a]" aria-hidden="true" />
      <p>
        <strong className="font-semibold text-[#1a140f]">{title}</strong>
        <br />
        {text}
      </p>
    </div>
  );
}

function TwoDays() {
  const { t } = useLang();
  const [active, setActive] = useState(0);

  return (
    <section className="flex flex-col gap-3 bg-[#f5edd9] px-4 py-11">
      <Heading className="pb-1.5 text-[#1a140f]">{t(c.daysTitle)}</Heading>

      <div role="group" aria-label={t({ en: "Choose a day", hi: "दिन चुनें" })} className="flex rounded-[26px] bg-white p-1">
        {c.days.map((day, i) => (
          <button
            key={day.tab.en}
            type="button"
            aria-pressed={active === i}
            onClick={() => setActive(i)}
            className={`flex-1 cursor-pointer whitespace-nowrap rounded-[22px] px-1.5 py-3 text-sm font-semibold leading-5 tracking-normal transition-colors ${
              active === i ? "bg-[#3d3326] text-white" : "text-[#3d3326] hover:bg-black/5"
            }`}
          >
            {t(day.tab)}
          </button>
        ))}
      </div>

      {/* Both days share one grid cell, so the page does not jump when switching. */}
      <div className="grid tracking-normal">
        {c.days.map((day, i) => (
          <div
            key={day.tab.en}
            aria-hidden={active !== i}
            className={`flex flex-col gap-3 [grid-area:1/1] ${active === i ? "" : "invisible"}`}
          >
            <div className="flex flex-col gap-1.5">
              <h3 className="text-[22px] font-bold leading-[30px] text-[#1a140f]">{t(day.title)}</h3>
              <p className="flex items-center gap-2 text-base font-semibold leading-6 text-[#1a140f]">
                <Calendar size={20} strokeWidth={2} className="shrink-0 text-[#8b4e0a]" aria-hidden="true" />
                {t(day.date)}
              </p>
            </div>
            {day.sessions.map((s) => (
              <div key={s.title.en} className="flex flex-auto items-start gap-3.5 rounded-[20px] border border-[#ebe3cf] bg-white p-3.5">
                <img src={s.image} alt={t(s.alt)} className="h-28 w-[88px] shrink-0 rounded-[14px] object-cover" />
                <div className="flex flex-col items-start gap-1.5">
                  <p className="rounded-md bg-[#f0e8d6] px-2.5 py-[3px] text-[13px] font-bold leading-[18px] text-[#7a3f05]">{t(s.label)}</p>
                  <h4 className="text-lg font-bold leading-6 text-[#1a140f]">{t(s.title)}</h4>
                  <p className="text-base leading-6">{t(s.text)}</p>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-2.5 rounded-[20px] border border-[#ebe3cf] bg-white p-4 text-base font-semibold leading-6 tracking-normal text-[#1a140f]">
        <p className="flex items-center gap-2.5">
          <Clock size={22} strokeWidth={2} className="shrink-0 text-[#8b4e0a]" aria-hidden="true" />
          {t(c.bothDays)}
        </p>
        <p className="flex items-center gap-2.5">
          <Monitor size={22} strokeWidth={2} className="shrink-0 text-[#8b4e0a]" aria-hidden="true" />
          {t(c.liveOnline)}
        </p>
      </div>
    </section>
  );
}

export default function WorkshopPage() {
  const { lang, t } = useLang();
  const hi = lang === "hi";

  return (
    <div className={`w-full bg-[#fffcf7] text-sm leading-5 text-[#2e261c] ${hi ? "tracking-normal" : "tracking-[0.25px]"}`}>
      {/* Hero */}
      <section className="relative bg-[#262016]">
        <img src="/images/workshop/hero.jpg" alt={t(c.heroAlt)} className="block h-[430px] w-full object-cover object-[50%_30%]" />
        <div className="absolute inset-x-0 top-0 h-[430px] bg-[linear-gradient(to_bottom,rgba(38,32,22,0)_30%,rgba(38,32,22,0.84)_58%,#262016_100%)]" />
        <div className="relative -mt-[196px] flex flex-col gap-2.5 px-6 pb-[76px] text-[#fffdf8]">
          <p className="text-xs font-semibold leading-4 text-[#e6c594]">{t(c.program)}</p>
          <h1 className={`text-[32px] font-extrabold ${hi ? "leading-[1.35]" : "leading-[1.2] tracking-[-0.5px]"}`}>{t(c.title)}</h1>
          <p className="text-base font-medium leading-6">{t(c.tagline)}</p>
        </div>
      </section>

      {/* Details card */}
      <section
        aria-label={t({ en: "Workshop details", hi: "वर्कशॉप की जानकारी" })}
        className="relative mx-4 -mt-[52px] flex flex-col gap-3.5 rounded-[20px] bg-white p-5 shadow-[0_8px_24px_rgba(61,50,38,0.12)]"
      >
        <Detail icon={Calendar} title={t(c.dates)} text={t(c.weekdays)} />
        <Detail icon={Clock} title={t(c.time)} text={t(c.liveOnline)} />
        <Detail icon={Globe} title={t(c.language)} text={t(c.languageNote)} />
        <div className="flex items-center gap-4 border-t-[1.5px] border-dashed border-[#c4b49a] pt-3.5">
          <p className="text-[32px] font-extrabold leading-10 tracking-[-0.5px] text-[#1a140f]">₹499</p>
          <p className="text-xs font-medium leading-4 text-[#544738]">{t(c.included)}</p>
        </div>
      </section>

      {/* About */}
      <section className="flex flex-col gap-3.5 px-6 pb-11 pt-10">
        <Heading>{t(c.aboutTitle)}</Heading>
        <p className="text-base font-medium leading-6 text-[#8b4e0a]">{t(c.aboutLead)}</p>
        {c.aboutParagraphs.map((p) => (
          <p key={p.en}>{t(p)}</p>
        ))}
      </section>

      <TwoDays />

      {/* Why join */}
      <section className="flex flex-col gap-4 bg-white px-5 py-11">
        <Heading>{t(c.whyTitle)}</Heading>
        <div className="grid grid-cols-2 gap-3">
          {c.reasons.map((r) => (
            <div key={r.icon} className="flex flex-col gap-3 rounded-[20px] border border-[#ebe3cf] bg-[#fffcf7] p-[13px]">
              <div className="size-12 rounded-full bg-[#f0e8d6]">
                <img src={`/images/workshop/icon-${r.icon}.svg`} alt="" className="block size-12" />
              </div>
              <p className="text-[13px] font-semibold leading-[19px] tracking-normal text-[#1a140f]">{t(r.text)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Experts */}
      <section className="flex flex-col gap-4 bg-[#f5edd9] px-6 py-11">
        <Heading>{t(c.expertsTitle)}</Heading>
        <div className="divide-y divide-[#ebe3cf] rounded-[20px] bg-white px-4 py-1 shadow-[0_8px_24px_rgba(61,50,38,0.06)]">
          {c.experts.map((e) => (
            <div key={e.name.en} className="flex items-center gap-3.5 py-4">
              <img src={e.image} alt={t(e.name)} style={{ objectPosition: e.position }} className="size-[76px] shrink-0 rounded-full object-cover" />
              <div>
                <p className="text-[11px] leading-4 text-[#594724]">{t(e.role)}</p>
                <h3 className="text-base font-semibold leading-6 text-[#1a140f]">{t(e.name)}</h3>
                <p className="text-[13px] leading-[18px] text-[#544738]">{t(e.credentials)}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bonuses */}
      <section className="flex flex-col gap-[18px] px-4 py-11">
        <Heading className="px-2 text-[#1a140f]">{t(c.bonusTitle)}</Heading>
        <div className="grid grid-cols-2 gap-2.5">
          {c.bonuses.map((b, i) => {
            const Icon = bonusIcons[i];
            return (
              <div key={b.label.en} className="flex flex-col gap-1.5 rounded-[14px] border border-[#ebe3cf] bg-white px-3.5 py-4">
                <div className="flex items-center justify-between">
                  <Icon size={22} strokeWidth={1.75} className="shrink-0 text-[#2d4a3e]" aria-hidden="true" />
                  <p className="text-xs font-medium leading-4 text-[#544738]">{t(b.label)}</p>
                </div>
                <h3 className="pt-1 text-sm font-semibold leading-5 text-[#1a140f]">{t(b.title)}</h3>
                <p className="text-xs leading-[18px]">{t(b.text)}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Who should attend */}
      <section className="flex flex-col gap-4 bg-white px-5 py-11">
        <Heading>{t(c.attendTitle)}</Heading>
        <ul className="flex flex-col gap-3">
          {c.attendees.map((a) => (
            <li key={a.en} className="flex gap-3 text-base leading-[26px] tracking-normal">
              <CircleCheck size={24} strokeWidth={2} className="shrink-0" aria-hidden="true" />
              <span>{t(a)}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="flex flex-col gap-2.5 bg-[#f5edd9] px-6 py-11 text-[13px]">
        <Heading className="pb-2 text-[#1a140f]">{t(c.faqTitle)}</Heading>
        {c.faqs.map((f, i) => (
          <details key={f.q.en} open={i === 0} className="group rounded-[14px] border border-[#7a6542] bg-[#fffdf8]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-[14px] px-[18px] py-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3d3326] [&::-webkit-details-marker]:hidden">
              {t(f.q)}
              <ChevronDown size={16} strokeWidth={2} className="shrink-0 transition-transform duration-200 group-open:rotate-180" aria-hidden="true" />
            </summary>
            <p className="border-t border-[#e8d9be] px-[18px] pb-[18px] pt-3.5 leading-[1.6]">{t(f.a)}</p>
          </details>
        ))}
      </section>

      {/* Registration */}
      <section id="register" className="relative overflow-hidden bg-[#4a3d2e] px-5 py-10">
        {REGISTRATION_PHOTO && (
          <>
            <img src={REGISTRATION_PHOTO} alt="" className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-[#262016]/45" />
          </>
        )}
        <div className="relative flex flex-col gap-4">
          <Heading className="text-white [text-shadow:0_1px_6px_rgba(26,20,15,0.65)]">{t(c.registerTitle)}</Heading>
          <div className="flex flex-col gap-3 rounded-[20px] bg-[#fffcf7] p-4">
            <div>
              <p className="text-[13px] font-semibold leading-[18px] text-[#594724]">{t(c.feeLabel)}</p>
              <p className="text-[32px] font-extrabold leading-[44px] tracking-[-0.5px] text-[#1a140f]">₹499</p>
              <p className="leading-[22px] text-[#4a3d2e]">{t(c.included)}</p>
            </div>
            <div className="h-px bg-[#ebe3cf]" />
            <p className="font-semibold text-[#8b4e0a]">{t(c.dateAndMode)}</p>
            <div className="h-px bg-[#ebe3cf]" />
            <p className="leading-[22px]">{t(c.registerNote)}</p>
            <Link
              href="/enroll"
              className="rounded-[16px] bg-[#3d3326] px-5 py-3.5 text-center font-semibold text-white transition-colors hover:bg-[#2a1f19]"
            >
              {t(c.registerButton)}
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="flex flex-col gap-3 bg-[#262016] px-5 py-6 text-xs font-medium leading-[18px] text-[#fffdf8]">
        <div className="flex items-center gap-3">
          <img src="/images/logo-icon.png" alt="" className="size-9 rounded-full object-cover" />
          <p className="text-[#e6c594]">
            <strong className="font-semibold text-white">{t(c.footerName)}</strong>
            <br />
            {t(c.footerLine)}
          </p>
        </div>
        <p>{t(c.footerNote)}</p>
      </footer>
    </div>
  );
}
