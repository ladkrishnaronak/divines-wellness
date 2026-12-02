"use client";

import { Calendar, Monitor, PhoneCall, MapPin, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";

const items = [
  {
    Icon: Calendar,
    label: { en: "Duration", hi: "अवधि" },
    value: { en: "3 Months", hi: "3 महीने" },
    detail: {
      en: "6 one-hour consultations for each pillar within 3 months. Starting date flexible.",
      hi: "3 महीनों में हर स्तंभ (पिलर) के लिए एक-एक घंटे के 6 कंसल्टेशन। शुरू करने की तारीख आपकी सुविधा के अनुसार।",
    },
  },
  {
    Icon: Monitor,
    label: { en: "Mode", hi: "माध्यम" },
    value: { en: "Online/Live", hi: "ऑनलाइन/लाइव" },
    detail: {
      en: "In-person / online. Join from anywhere via Zoom sessions. Time is scheduled as per your convenience.",
      hi: "आमने-सामने / ऑनलाइन। Zoom सेशन से कहीं से भी जुड़ें। समय आपकी सुविधा के अनुसार तय किया जाता है।",
    },
  },
  {
    Icon: PhoneCall,
    label: { en: "1:1 call", hi: "1:1 कॉल" },
    value: { en: "Paid", hi: "सशुल्क" },
    detail: {
      en: "One-on-one guidance tailored specifically to your wellness needs. Click Enroll to book.",
      hi: "आपकी सेहत की ज़रूरतों के हिसाब से खास आपके लिए व्यक्तिगत मार्गदर्शन। बुक करने के लिए \"जुड़ें\" पर क्लिक करें।",
    },
  },
  {
    Icon: MapPin,
    label: { en: "Location", hi: "स्थान" },
    value: { en: "Surat, India", hi: "सूरत, भारत" },
    detail: {
      en: "319-321, Highfield Ascot, VIP Road, Vesu, Surat, Gujarat, 395007, India",
      hi: "319-321, Highfield Ascot, VIP Road, Vesu, Surat, Gujarat, 395007, India",
    },
  },
];

const DURATION = 550; // ms — keep in sync with duration-[550ms] below

/** Front of a card: the small stat button exactly as it looks at rest. */
function CardFace({ item }: { item: (typeof items)[number] }) {
  const { t, lang } = useLang();
  return (
    <>
      <div className="flex size-[clamp(27px,8vw,34px)] items-center justify-center rounded-full border-[1.5px] border-[#b89a5a] bg-[#f5edd9]">
        <item.Icon size={16} strokeWidth={1.75} className="text-[#7a6a55]" />
      </div>
      <p className="w-full text-center text-[clamp(9px,2.8vw,12px)] font-medium uppercase leading-tight tracking-[0.3px] whitespace-nowrap text-[#4a3d2e]">
        {t(item.label)}
      </p>
      <p className={`w-full text-center ${lang === "hi" ? "text-[clamp(10px,2.75vw,12.5px)]" : "text-[clamp(11px,3.15vw,14px)]"} font-bold leading-tight whitespace-nowrap text-[#3d3326]`}>
        {t(item.value)}
      </p>
    </>
  );
}

export default function ProgramOverview() {
  const { t } = useLang();
  const rowRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // active = which card is lifted; expanded = whether it has flipped open.
  const [active, setActive] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [origin, setOrigin] = useState({ left: 0, width: 0 });

  function open(index: number) {
    const row = rowRef.current;
    const card = cardRefs.current[index];
    if (!row || !card) return;
    const r = row.getBoundingClientRect();
    const c = card.getBoundingClientRect();
    setOrigin({ left: c.left - r.left, width: c.width });
    setActive(index);
    setExpanded(false);
    // Two frames so the panel paints at the card's spot before animating out.
    requestAnimationFrame(() => requestAnimationFrame(() => setExpanded(true)));
  }

  function close() {
    setExpanded(false);
    window.setTimeout(() => setActive(null), DURATION);
  }

  function toggle(index: number) {
    if (active === null) open(index);
    else close();
  }

  // Esc closes the panel.
  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const item = active !== null ? items[active] : null;

  return (
    <section className="w-full bg-white flex items-center justify-center px-2.5 py-3.5 shadow-[0px_2px_4px_rgba(0,0,0,0.04)]">
      {/* The row keeps its layout; it only grows a little taller while a card is open */}
      <div
        ref={rowRef}
        className={`relative flex w-full max-w-md items-center justify-center gap-1.5 transition-[min-height] duration-[550ms] ease-out [perspective:1200px] motion-reduce:transition-none ${
 expanded ? "min-h-[96px] " : "min-h-0"
 }`}
      >
        {items.map((it, idx) => (
          <button
            key={it.label.en}
            ref={(el) => {
              cardRefs.current[idx] = el;
            }}
            type="button"
            onClick={() => toggle(idx)}
            aria-expanded={active === idx}
            aria-controls="program-overview-detail"
            className={`flex w-1/4 min-w-0 flex-1 flex-col items-center justify-center gap-1 self-center rounded-[8px] border border-[#e8dcc8] bg-white px-0.5 py-2.5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#f5edd8]/40 ${
 active === idx ? "invisible" : ""
 }`}
          >
            <CardFace item={it} />
          </button>
        ))}

        {/* Flip panel: starts on top of the tapped card, flips 180° while growing
            to fill the whole row, then reverses back into the card on close. */}
        {item && (
          <div
            id="program-overview-detail"
            role="region"
            aria-live="polite"
            aria-label={`${t(item.label)} – ${t({ en: "details", hi: "विवरण" })}`}
            onClick={close}
            className="absolute inset-y-0 z-10 cursor-pointer transition-all duration-[550ms] ease-[cubic-bezier(0.4,0,0.2,1)] [transform-style:preserve-3d] motion-reduce:transition-none"
            style={{
              left: expanded ? 0 : origin.left,
              width: expanded ? "100%" : origin.width,
              transform: expanded ? "rotateY(180deg)" : "rotateY(0deg)",
            }}
          >
            {/* Front face = the small card */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[3px] rounded-[8px] border border-[#e8dcc8] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.04)] [backface-visibility:hidden]">
              <CardFace item={item} />
            </div>

            {/* Back face = Figma "Info - …" panel */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[5px] overflow-hidden rounded-[12px] bg-white px-5 py-2.5 shadow-[0px_4px_16px_0px_rgba(0,0,0,0.12)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
              <div className="h-[2px] w-10 shrink-0 rounded-[2px] bg-[#b89959]" />
              <div className="flex w-full items-center gap-2">
                <item.Icon size={16} strokeWidth={2} className="shrink-0 text-[#8b4e0a]" aria-hidden="true" />
                <p className="text-sm font-semibold leading-5 tracking-[0.1px] text-[#3d3326]">{t(item.label)}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    close();
                  }}
                  aria-label={t({ en: "Close details", hi: "विवरण बंद करें" })}
                  className="ml-auto flex size-6 shrink-0 items-center justify-center rounded-full text-[#7a6a55] hover:bg-[#f5edd9]"
                >
                  <X size={14} strokeWidth={2} />
                </button>
              </div>
              <p className="w-full text-xs font-medium leading-4 tracking-[0.4px] text-[#4a3d2e]">
                {t(item.detail)}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
