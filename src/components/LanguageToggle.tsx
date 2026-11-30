"use client";

import { useLang, type Lang } from "@/i18n/LanguageProvider";

// Figma "Language · English / हिन्दी" (node 1219:3023): a white bar under the
// header with a two-option pill on the right, same style as the Symptom
// Checker toggle.
const options: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "hi", label: "हिन्दी" },
];

export default function LanguageToggle() {
  const { lang, setLang } = useLang();

  return (
    <div className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[600px] items-center justify-end gap-2 px-4 py-1">
        <div
          role="group"
          aria-label="Language / भाषा"
          className="flex items-center justify-center rounded-[21.6px] bg-[#ebe4da] p-[3.6px]"
        >
          {options.map(({ value, label }) => {
            const active = lang === value;
            return (
              <button
                key={value}
                type="button"
                lang={value}
                aria-pressed={active}
                onClick={() => setLang(value)}
                className={`flex items-center justify-center rounded-[18px] px-[16.2px] py-[9px] text-[10.8px] font-medium leading-[14.4px] tracking-[0.45px] whitespace-nowrap transition-colors ${
                  active ? "bg-[#3d3326] text-white" : "text-[#3d3326] hover:bg-black/5"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
