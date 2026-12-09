"use client";

import { useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";

const pillars = [
  {
    num: "01",
    title: "Foundation",
    tagline: "Identify triggers",
    cardLine: "Identify triggers", // Figma Pillar Card (927:658) second line
    color: "#7a6a55",
    focus: "Comprehensive assessment & root-cause analysis",
    actions: [
      "Complete comprehensive health assessment",
      "Identify lifestyle & dietary triggers",
      "Baseline lab review & symptom mapping",
    ],
    outcomes: [
      "Clear understanding of root causes",
      "Personalized healing roadmap",
      "Awareness of key triggers",
    ],
    tags: "Assess • Diagnose • Personalize",
    hi: {
      title: "नींव",
      tagline: "ट्रिगर्स (कारणों) की पहचान",
      cardLine: "ट्रिगर्स (कारणों) की पहचान",
      focus: "संपूर्ण जाँच और बीमारी की जड़ का विश्लेषण",
      actions: [
        "पूरी स्वास्थ्य जाँच (हेल्थ असेसमेंट)",
        "जीवनशैली और खान-पान से जुड़े ट्रिगर्स की पहचान",
        "शुरुआती लैब रिपोर्ट की समीक्षा और लक्षणों की मैपिंग",
      ],
      outcomes: [
        "बीमारी की जड़ की साफ़ समझ",
        "आपके लिए व्यक्तिगत हीलिंग रोडमैप",
        "मुख्य ट्रिगर्स के प्रति जागरूकता",
      ],
      tags: "आकलन • निदान • व्यक्तिगत प्लान",
    },
    file: "pillar-foundation.png",
  },
  {
    num: "02",
    title: "Vitality",
    tagline: "Heal your gut, feed your cells",
    cardLine: "Restore gut & energy", // Figma Pillar Card (927:658) second line
    color: "#8b6f47",
    focus: "Restore gut health & cellular energy",
    actions: [
      "Gut-healing, anti-inflammatory nutrition protocol",
      "Micronutrient & metabolic optimization",
      "Structured yoga, pranayama & sleep correction",
    ],
    outcomes: [
      "Improved digestion & sustained energy",
      "Better weight regulation",
      "Enhanced overall vitality",
    ],
    tags: "Heal • Nourish • Energize",
    hi: {
      title: "ऊर्जा",
      tagline: "पेट को ठीक करें, कोशिकाओं को पोषण दें",
      cardLine: "पेट और ऊर्जा को ठीक करना",
      focus: "पेट की सेहत और कोशिकाओं की ऊर्जा को वापस लाना",
      actions: [
        "पेट ठीक करने वाला, सूजन कम करने वाला पोषण प्लान",
        "सूक्ष्म पोषक तत्वों (माइक्रोन्यूट्रिएंट्स) और मेटाबॉलिज़्म को बेहतर बनाना",
        "व्यवस्थित योग, प्राणायाम और नींद में सुधार",
      ],
      outcomes: [
        "बेहतर पाचन और दिनभर बनी रहने वाली ऊर्जा",
        "वज़न पर बेहतर नियंत्रण",
        "कुल मिलाकर ज़्यादा ऊर्जा और ताज़गी",
      ],
      tags: "ठीक करें • पोषण दें • ऊर्जा भरें",
    },
    file: "pillar-vitality.png",
  },
  {
    num: "03",
    title: "Balance",
    tagline: "Align mind, body & hormones",
    cardLine: "Regulate stress & hormones", // Figma Pillar Card (927:658) second line
    color: "#6b5a47",
    focus: "Regulate stress & hormonal rhythm",
    actions: [
      "Stress assessment with mind coaching",
      "Meditation & nervous system regulation",
      "Hormone-supportive lifestyle practices",
    ],
    outcomes: [
      "Reduced anxiety, better sleep",
      "Stable mood & emotional resilience",
      "Improved hormonal balance",
    ],
    tags: "Regulate • Calm • Stabilize",
    hi: {
      title: "संतुलन",
      tagline: "मन, शरीर और हार्मोन्स में तालमेल",
      cardLine: "तनाव और हार्मोन्स को संतुलित करना",
      focus: "तनाव और हार्मोन्स की लय को संतुलित करना",
      actions: [
        "माइंड कोचिंग के साथ तनाव का आकलन",
        "ध्यान (मेडिटेशन) और नर्वस सिस्टम को शांत करना",
        "हार्मोन्स को सहारा देने वाली जीवनशैली की आदतें",
      ],
      outcomes: [
        "कम चिंता, बेहतर नींद",
        "स्थिर मूड और भावनात्मक मज़बूती",
        "हार्मोन्स का बेहतर संतुलन",
      ],
      tags: "संतुलित करें • शांत करें • स्थिर करें",
    },
    file: "pillar-balance.png",
  },
  {
    num: "04",
    title: "Liberation",
    tagline: "Clear boundaries, sustain results",
    cardLine: "Sustain long-term", // Figma Pillar Card (927:658) second line
    color: "#a0845a",
    focus: "Sustain long-term stability",
    actions: [
      "Correct hidden lifestyle barriers",
      "Detox-support & anti-inflammatory strategies",
      "Long-term nutrition & relapse-prevention plan",
    ],
    outcomes: [
      "Sustainable thyroid & hormonal balance",
      "Long-term energy & weight stability",
      "Confidence in self-managing your health",
    ],
    tags: "Sustain • Protect • Empower",
    hi: {
      title: "मुक्ति",
      tagline: "रुकावटें दूर करें, नतीजे बनाए रखें",
      cardLine: "लंबे समय तक बनाए रखना",
      focus: "लंबे समय तक स्थिरता बनाए रखना",
      actions: [
        "जीवनशैली की छुपी हुई रुकावटों को ठीक करना",
        "डिटॉक्स में मदद और सूजन कम करने के तरीके",
        "लंबे समय का पोषण प्लान, ताकि बीमारी दोबारा न लौटे",
      ],
      outcomes: [
        "थायरॉइड और हार्मोन्स का टिकाऊ संतुलन",
        "लंबे समय तक ऊर्जा और स्थिर वज़न",
        "अपनी सेहत खुद संभालने का आत्मविश्वास",
      ],
      tags: "बनाए रखें • सुरक्षित रखें • सशक्त बनाएँ",
    },
    file: "pillar-liberation.png",
  },
];

export default function ProgramJourney() {
  const { lang, t } = useLang();
  const [selectedPillar, setSelectedPillar] = useState<typeof pillars[0] | null>(null);

  const closeModal = (p: typeof pillars[0] | null) => {
    setSelectedPillar(p);
    if (!p) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  };

  // Show each pillar's Hindi copy when Hindi is selected.
  const L = (p: (typeof pillars)[number]) => (lang === "hi" ? { ...p, ...p.hi } : p);
  const sp = selectedPillar ? L(pillars.find((p) => p.num === selectedPillar.num) ?? selectedPillar) : null;

  return (
    <section id="program-details" className="flex w-full scroll-mt-[120px] flex-col items-center gap-7 bg-[#fffcf7] px-5 py-11">
      <div className="flex w-full flex-col items-center gap-2.5">
        <div className="bg-[#f0e8d6] px-3.5 py-1.5 rounded-[20px]">
          <p className="text-xs font-medium text-[#4a3d2e] uppercase tracking-[0.5px]">
            {t({ en: "The Journey", hi: "यात्रा" })}
          </p>
        </div>
        <h2 className="text-center text-2xl font-bold text-[#3d3326] leading-tight">
          {lang === "hi" ? (
            <>3 महीने – 4D व्यवस्थित<br />हीलिंग यात्रा</>
          ) : (
            <>3 Months - 4D Structured<br />Healing Journey</>
          )}
        </h2>
        <p className="max-w-md text-center text-sm text-[#7d6e5e] italic">
          {t({ en: "Personalized Guidance – Plans tailored to your unique needs & health goals", hi: "व्यक्तिगत मार्गदर्शन – आपकी ज़रूरतों और सेहत के लक्ष्यों के अनुसार बनाए गए प्लान" })}
        </p>
      </div>

      {/* 2x2 Grid on mobile, single row of 4 from tablet up */}
      <div className="grid w-full max-w-2xl grid-cols-2 gap-3.5">
        {pillars.map(L).map((pillar) => (
          <button
            key={pillar.num}
            onClick={() => closeModal(pillars.find((p) => p.num === pillar.num) ?? null)}
            className="group flex flex-col overflow-hidden rounded-[14px] bg-white text-left shadow-[0px_4px_16px_0px_rgba(0,0,0,0.1)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]"
          >
            {/* Photo + badge — Figma Pillar Card (927:658) */}
            <div className="relative h-[140px] w-full shrink-0 overflow-hidden">
              <img
                src={`/images/${pillar.file}`}
                alt={pillar.title}
                className="size-full object-cover"
              />
              <span className="absolute bottom-2.5 left-2.5 rounded-[6px] bg-[#2d4a3e] px-2 py-1 text-xs font-semibold leading-[1.4] tracking-[1.5px] text-white">
                {t({ en: "Pillar", hi: "स्तंभ" })} {pillar.num}
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-1 px-3 pb-3.5 pt-3 text-[#2e261c]">
              <h3 className="text-lg font-bold leading-6 tracking-[0.15px]">{pillar.title}</h3>
              <p className="text-xs font-medium leading-4 tracking-[0.5px]">{pillar.cardLine}</p>
              <p className="text-xs font-medium leading-4 tracking-[0.5px]">{pillar.tags}</p>
            </div>
          </button>
        ))}
      </div>

      {/* Modal — centered card matching Figma's pillar detail reference,
          not a bottom sheet: margin on all sides, fully rounded, visible
          backdrop, and a clearly visible close button. */}
      {sp && (
        <div
          onClick={() => closeModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 py-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm overflow-hidden rounded-2xl bg-[#faf3e0] shadow-2xl max-h-[85vh] overflow-y-auto [transform:translateZ(0)]"
          >
            {/* Photo Hero — badge, close, title & tagline all overlay the image */}
            <div className="relative h-44 w-full shrink-0">
              <img
                src={`/images/${sp.file}`}
                alt={sp.title}
                className="block size-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to bottom, transparent 40%, ${sp.color}e6)`,
                }}
              />
              {/* Pillar badge */}
              <span className="absolute left-3 top-3 rounded-full bg-[#f5edd9] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#3d3326]">
                {t({ en: "Pillar", hi: "स्तंभ" })} {sp.num}
              </span>
              {/* Close Button */}
              <button
                onClick={() => closeModal(null)}
                aria-label={t({ en: "Close", hi: "बंद करें" })}
                className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#3d3326] shadow-md transition-colors hover:bg-white/90"
              >
                ✕
              </button>
              {/* Title + tagline, bottom of image */}
              <div className="absolute bottom-3 left-4 right-4">
                <h2 className="text-xl font-bold text-white">{sp.title}</h2>
                <p className="text-sm italic text-white/85">{sp.tagline}</p>
              </div>
            </div>

            {/* Body */}
            <div className="flex flex-col gap-5 px-4.5 py-5 pb-8">
              {/* Focus */}
              <div
                className="rounded-xl p-3.5"
                style={{
                  background: `${sp.color}18`,
                  border: `1.5px solid ${sp.color}30`,
                }}
              >
                <div
                  className="text-[10px] font-bold uppercase tracking-widest mb-1"
                  style={{ color: sp.color }}
                >
                  {t({ en: "Core Focus Area", hi: "मुख्य फोकस" })}
                </div>
                <p className="text-sm leading-relaxed text-[#3a2010]">{sp.focus}</p>
              </div>

              {/* Actions */}
              <div>
                <div className="text-sm font-bold mb-3 text-[#3d3326]">
                  {t({ en: "Action Steps", hi: "क्या-क्या किया जाएगा" })}
                </div>
                <div className="space-y-0">
                  {sp.actions.map((action, i) => (
                    <div
                      key={i}
                      className="flex gap-2.5 items-start py-2.5"
                      style={{
                        borderBottom:
                          i < sp.actions.length - 1 ? "1px solid rgba(139,78,10,0.1)" : "none",
                      }}
                    >
                      <div
                        className="w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-[11px] font-bold border-[1.5px]"
                        style={{
                          borderColor: "#c9a86a",
                          color: "#8b4e0a",
                        }}
                      >
                        {i + 1}
                      </div>
                      <p className="text-sm leading-relaxed text-[#3a2010]">{action}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcomes */}
              <div>
                <div className="text-sm font-bold mb-3 text-[#2d6a4f]">
                  {t({ en: "Expected Outcomes", hi: "अपेक्षित परिणाम" })}
                </div>
                <div className="space-y-0">
                  {sp.outcomes.map((outcome, i) => (
                    <div
                      key={i}
                      className="flex gap-2.5 items-start py-2.5"
                      style={{
                        borderBottom:
                          i < sp.outcomes.length - 1 ? "1px solid rgba(139,78,10,0.1)" : "none",
                      }}
                    >
                      <span className="text-[#2d6a4f] flex-shrink-0 text-sm leading-relaxed">✓</span>
                      <p className="text-sm leading-relaxed text-[#3a2010]">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
