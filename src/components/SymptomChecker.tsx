"use client";

import { useState } from "react";
import Link from "next/link";
import { useLang } from "@/i18n/LanguageProvider";

const healthSymptoms = [
  { label: { en: "Constant Fatigue", hi: "लगातार थकान" }, file: "symptom-fatigue.jpg" },
  { label: { en: "Weight Gain", hi: "वज़न बढ़ना" }, file: "symptom-weight.jpg" },
  { label: { en: "Hair Fall", hi: "बाल झड़ना" }, file: "symptom-hairfall.jpg" },
  { label: { en: "Irregular Cycles", hi: "अनियमित पीरियड्स" }, file: "symptom-cycles.jpg" },
  { label: { en: "Anxiety and Stress", hi: "चिंता और तनाव" }, file: "symptom-anxiety.jpg" },
  { label: { en: "Dry Skin", hi: "रूखी त्वचा" }, file: "symptom-dryskin.jpg" },
  { label: { en: "Mood Swings", hi: "मूड स्विंग्स" }, file: "symptom-mood.jpg" },
  { label: { en: "Heart Palpitations", hi: "दिल की धड़कन तेज़ होना" }, file: "symptom-heart.jpg" },
  { label: { en: "Cold & Constipation", hi: "ठंड लगना और कब्ज़" }, file: "symptom-cold.jpg" },
];

const lifestyleSymptoms = [
  { label: { en: "Thyroid & Hormonal Health", hi: "थायरॉइड और हार्मोनल स्वास्थ्य" }, file: "symptom-thyroid.png" },
  { label: { en: "Diabetes & Metabolic Health", hi: "डायबिटीज़ और मेटाबॉलिक स्वास्थ्य" }, file: "symptom-diabetes.png" },
  { label: { en: "Respiratory Wellness", hi: "साँस से जुड़ी सेहत" }, file: "symptom-respiratory.png" },
  { label: { en: "Arthritis & Joint Health", hi: "गठिया और जोड़ों की सेहत" }, file: "symptom-arthritis.png" },
  { label: { en: "Lupus & Autoimmune", hi: "ल्यूपस और ऑटोइम्यून" }, file: "symptom-lupus.png" },
  { label: { en: "Gut & Digestive Health", hi: "पेट और पाचन की सेहत" }, file: "symptom-gut.png" },
  { label: { en: "Skin & Autoimmune Health", hi: "त्वचा और ऑटोइम्यून स्वास्थ्य" }, file: "symptom-skin-auto.png" },
  { label: { en: "Women's Hormonal Health", hi: "महिलाओं का हार्मोनल स्वास्थ्य" }, file: "symptom-womens-health.png" },
  { label: { en: "Preventive & Lifestyle Health", hi: "बचाव और लाइफस्टाइल स्वास्थ्य" }, file: "symptom-preventive.png" },
];

export default function SymptomChecker() {
  const [activeTab, setActiveTab] = useState<"health" | "lifestyle">("health");

  const currentSymptoms = activeTab === "health" ? healthSymptoms : lifestyleSymptoms;
  const { t } = useLang();
  const heading =
    activeTab === "health"
      ? t({ en: "Are these silent health conditions affecting you?", hi: "क्या ये छुपी हुई स्वास्थ्य समस्याएँ आप पर असर डाल रही हैं?" })
      : t({ en: "Are these lifestyle patterns silently stealing your vitality?", hi: "क्या ये लाइफस्टाइल की आदतें चुपचाप आपकी ऊर्जा छीन रही हैं?" });

  return (
    <section className="flex w-full flex-col items-center justify-center gap-7 bg-[#faf7f2] px-6 pb-10 pt-7">
      <div className="flex w-full flex-col items-center gap-4">
        <p className="text-[11px] font-bold uppercase text-[#8b4e0a]">{t({ en: "Looks familiar?", hi: "क्या यह जाना-पहचाना लगता है?" })}</p>
        <h2 className="w-80 max-w-full text-center text-2xl font-bold leading-[1.25] text-[#3d3326]">
          {heading}
        </h2>

        {/* Toggle Slider — matches Figma "Toggle" component (413:1013) */}
        <div className="flex items-center bg-[#ebe4da] rounded-full p-1 w-fit">
          <button
            onClick={() => setActiveTab("health")}
            className={`rounded-[20px] px-[14px] py-[9px] text-xs font-medium transition-colors ${
 activeTab === "health"
 ? "bg-[#3d3326] text-white"
 : "text-[#3d3326] hover:bg-black/5"
 }`}
          >
            {t({ en: "Health Issues", hi: "स्वास्थ्य समस्याएँ" })}
          </button>
          <button
            onClick={() => setActiveTab("lifestyle")}
            className={`rounded-[20px] px-[14px] py-[9px] text-xs font-medium transition-colors ${
 activeTab === "lifestyle"
 ? "bg-[#3d3326] text-white"
 : "text-[#3d3326] hover:bg-black/5"
 }`}
          >
            {t({ en: "Lifestyle Diseases", hi: "लाइफस्टाइल बीमारियाँ" })}
          </button>
        </div>

      </div>

      {/* Symptom Grid with Swap Animation */}
      <div className="grid w-full max-w-2xl grid-cols-3 gap-4">
        {currentSymptoms.map(({ label, file }) => (
          <button
            key={label.en}
            type="button"
            className="flex flex-col items-center gap-2 text-center transition-opacity duration-300"
          >
            <div className="aspect-[102/108] w-full overflow-hidden rounded-[20px]">
              <img src={`/images/${file}`} alt={t(label)} className="size-full object-cover" />
            </div>
            <span className="text-[11px] font-semibold text-[#3d3326]">{t(label)}</span>
          </button>
        ))}
      </div>

      <div className="flex w-full flex-col items-center gap-1.5 text-center">
        <p className="w-[300px] max-w-full text-lg font-bold text-[#8b4e0a]">
          {t({ en: "If your answer is YES, you are not alone.", hi: "अगर आपका जवाब \"हाँ\" है, तो आप अकेले नहीं हैं।" })}
        </p>
        <p className="w-[300px] max-w-full text-[13px] font-semibold text-[#3d3326]">
          {t({
            en: "Divines Wellness Program helps you reset your lifestyle & restore your well-being holistically.",
            hi: "डिवाइन्स वेलनेस प्रोग्राम आपकी जीवनशैली को फिर से सही दिशा देने और आपकी सेहत को समग्र (होलिस्टिक) तरीके से वापस लाने में मदद करता है।",
          })}
        </p>
        {/* Opens the My Health Score questionnaire (follows the site language) */}
        <Link
          href="/health-score"
          className="hs-cta mt-4 flex h-[60px] w-full max-w-[420px] items-center justify-center gap-2.5 rounded-[10px] bg-[#3d3326] px-5 text-lg font-semibold leading-[1.4] tracking-[0.2px] text-white transition-colors hover:bg-[#262016] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5c442]"
        >
          {/* Hero CTA: gold leaf gently sways, arrow nudges forward (motion off for reduced-motion users) */}
          <svg className="hs-leaf" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 21V11" stroke="#e6c594" strokeWidth="2" strokeLinecap="round" />
            <path d="M12 12C12 7 8 4 4 4c0 5 3 8 8 8Z" fill="#e6c594" />
            <path d="M12 14c0-4 3-7 8-7 0 4-3 7-8 7Z" fill="#e6c594" opacity=".75" />
          </svg>
          <span>{t({ en: "Check My Health Score — Free", hi: "मेरा हेल्थ स्कोर देखें — मुफ़्त" })}</span>
          <span className="hs-arrow" aria-hidden="true">→</span>
        </Link>
        <p className="mt-2 w-[300px] max-w-full text-xs leading-[1.5] text-[#4a3d2e]">
          {t({
            en: "Know your score, find what to improve, and see how Divines Wellness can guide you.",
            hi: "अपना स्कोर जानें, समझें कि क्या सुधारना है, और देखें कि डिवाइन्स वेलनेस आपका मार्गदर्शन कैसे कर सकता है।",
          })}
        </p>
      </div>
    </section>
  );
}
