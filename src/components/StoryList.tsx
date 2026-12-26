"use client";

import { useRef, useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";

// Client reviews supplied by The Divines Health (Oct 2026).
// Photos are not added yet: each card shows the person's initials in an oval.
// To add a photo later, put it in /public/images and set image: "file-name.jpg".
type Story = {
  author: string;
  location?: string;
  image?: string;
  title: string;
  quote: string[];
  tags: string[];
  /** Hindi version of the visible text (from the translation doc). */
  hi?: { author: string; title: string; quote: string[]; tags: string[] };
};

const stories: Story[] = [
  {
    author: "Manisha Dhelia", image: "story-manisha.jpg",
    title: "Thyroid back in balance through yoga",
    quote: [
      "I was diagnosed with thyroid imbalance in 2018, with a TSH level of 6.27, and began medication, which later increased to Euthyroid 50. In October 2022, I joined the yoga sessions and started following the holistic practices consistently.",
      "When I repeated my tests in May 2023, my TSH had improved to 1.01. Under medical guidance, I was able to gradually stop the medication, and since then I have been maintaining my thyroid health naturally through disciplined lifestyle and yoga practice.",
    ],
    tags: ["Thyroid health", "Yoga & lifestyle"],
    hi: {
      author: "मनीषा धेलिया",
      title: "योग से थायरॉइड फिर से संतुलन में",
      quote: [
        "2018 में मुझे थायरॉइड असंतुलन का पता चला, मेरा TSH लेवल 6.27 था, और मैंने दवा शुरू की, जो बाद में बढ़कर Euthyroid 50 हो गई। अक्टूबर 2022 में मैंने योग सेशन जॉइन किए और होलिस्टिक अभ्यासों को नियमित रूप से अपनाना शुरू किया।",
        "मई 2023 में जब मैंने दोबारा टेस्ट करवाए, तो मेरा TSH सुधरकर 1.01 हो गया था। डॉक्टर की देखरेख में मैं धीरे-धीरे दवा बंद कर पाई, और तब से मैं अनुशासित जीवनशैली और योग अभ्यास से अपने थायरॉइड को प्राकृतिक रूप से संतुलित रख रही हूँ।",
      ],
      tags: ["थायरॉइड की सेहत", "योग और जीवनशैली"],
    },
  },
  {
    author: "Dr. Suchi Patel", image: "story-suchi.jpg",
    title: "Regular cycles and more energy",
    quote: [
      "I would like to sincerely thank Dr. Neha Solanki ma’am and her team, especially Dt. Jyoti ma’am, for their right guidance in managing my hypothyroidism. With their structured support, my menstrual cycle has become regular without the need for hormonal pills.",
      "I have also noticed a significant improvement in my skin texture. The early morning tiredness and daytime lethargy have reduced considerably, and I feel more active throughout the day. Along with the program, I continue strength training and complete 10,000 steps daily, along with my regular household responsibilities.",
      "I am truly grateful for the positive changes in my health.",
    ],
    tags: ["Hypothyroidism", "Hormonal balance"],
    hi: {
      author: "डॉ. सुची पटेल",
      title: "नियमित पीरियड्स और ज़्यादा ऊर्जा",
      quote: [
        "मैं डॉ. नेहा सोलंकी मैम और उनकी टीम, खासकर Dt. ज्योति मैम का, मेरे हाइपोथायरॉइडिज़्म को संभालने में सही मार्गदर्शन के लिए दिल से धन्यवाद करना चाहती हूँ। उनके व्यवस्थित सहयोग से मेरे पीरियड्स बिना हार्मोनल गोलियों के नियमित हो गए हैं।",
        "मैंने अपनी त्वचा की बनावट में भी काफ़ी सुधार देखा है। सुबह की थकान और दिनभर की सुस्ती काफ़ी कम हो गई है, और मैं पूरे दिन ज़्यादा एक्टिव महसूस करती हूँ। प्रोग्राम के साथ-साथ मैं स्ट्रेंथ ट्रेनिंग करती हूँ और रोज़ 10,000 कदम चलती हूँ, साथ ही घर की रोज़मर्रा की ज़िम्मेदारियाँ भी निभाती हूँ।",
        "अपनी सेहत में आए इन अच्छे बदलावों के लिए मैं सच में आभारी हूँ।",
      ],
      tags: ["हाइपोथायरॉइडिज़्म", "हार्मोनल संतुलन"],
    },
  },
  {
    author: "Ruchi Das", image: "story-ruchi.jpg",
    title: "From young patient to yoga trainer",
    quote: [
      "I was just eight years old when I was diagnosed with hypothyroidism. It was a confusing time for me and my family, but we were guided to Dr. Neha Solanki for homeopathic treatment along with yoga therapy. With her patience, compassionate care, and consistent guidance through both healing approaches, my health gradually improved until I recovered completely. Today, I feel grateful to work alongside her as a yoga trainer — turning what once felt like a childhood challenge into a meaningful journey of helping others heal.",
    ],
    tags: ["Childhood recovery", "Yoga therapy"],
    hi: {
      author: "रुचि दास",
      title: "छोटी उम्र की मरीज़ से योग ट्रेनर तक",
      quote: [
        "जब मुझे हाइपोथायरॉइडिज़्म का पता चला, तब मैं सिर्फ़ आठ साल की थी। यह मेरे और मेरे परिवार के लिए उलझन भरा समय था, लेकिन हमें होम्योपैथिक इलाज और योग थेरेपी के लिए डॉ. नेहा सोलंकी के पास भेजा गया। उनके धैर्य, स्नेह भरी देखभाल और दोनों तरीकों से लगातार मार्गदर्शन से मेरी सेहत धीरे-धीरे सुधरी और मैं पूरी तरह ठीक हो गई। आज मैं उनके साथ योग ट्रेनर के रूप में काम करके खुद को भाग्यशाली मानती हूँ — जो कभी बचपन की एक चुनौती लगती थी, वह अब दूसरों को ठीक होने में मदद करने का एक सार्थक सफ़र बन गई है।",
      ],
      tags: ["बचपन में रिकवरी", "योग थेरेपी"],
    },
  },
];

// "Dr. Suchi Patel" -> "SP"
function initials(name: string) {
  const parts = name.replace(/^Dr\.?\s+/i, "").trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}

export default function StoryList() {
  const { lang, t } = useLang();
  const shown = stories.map((st) => (lang === "hi" && st.hi ? { ...st, ...st.hi } : st));
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Highlight the dot for whichever slide is closest to centre while scrolling.
  function handleScroll() {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.min(Math.max(index, 0), stories.length - 1));
  }

  function goTo(index: number) {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  }

  return (
    <div className="flex w-full flex-col items-center gap-3 pb-14">
      {/* Horizontal scroll track: one story per screen, snaps to each card */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        aria-roledescription="carousel"
        aria-label={t({ en: "Client stories", hi: "लोगों की कहानियाँ" })}
        className="flex w-full snap-x snap-mandatory items-start overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {shown.map((story, idx) => (
          <div
            key={story.image ?? idx}
            className="w-full shrink-0 snap-center px-5"
            aria-roledescription="slide"
            aria-label={`${idx + 1} / ${stories.length}`}
          >
            <article className="mx-auto flex w-full max-w-[350px] flex-col gap-4 overflow-hidden rounded-[24px] border border-[#eae2cf] bg-white p-5 shadow-[0px_8px_24px_0px_rgba(61,50,38,0.06)]">
              <div className="flex aspect-video w-full shrink-0 items-center justify-center overflow-hidden rounded-[16px] bg-[#f2ede3]">
                {story.image ? (
                  <img
                    src={`/images/${story.image}`}
                    alt={story.location ? `${story.author}, ${story.location}` : story.author}
                    width={800}
                    height={450}
                    loading={idx === 0 ? "eager" : "lazy"}
                    className="size-full object-cover"
                  />
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-[152px] w-[120px] items-center justify-center rounded-[50%] border-2 border-[#e6c594] bg-[#3d3326] text-[34px] font-semibold tracking-[1px] text-[#e6c594] shadow-[0px_4px_12px_rgba(61,50,38,0.12)]"
                  >
                    {initials(stories[idx].author)}
                  </div>
                )}
              </div>

              {/* 12px spacer from Figma "overlap-spacing-adjustment" */}
              <div className="h-3 w-full shrink-0" aria-hidden="true" />

              <div className="flex w-full items-center justify-between gap-3 whitespace-nowrap">
                <p className="text-sm font-semibold leading-[1.4] tracking-[0.2px] text-[#3d3326]">
                  {story.location ? `${story.author} · ${story.location}` : story.author}
                </p>
                <p
                  className="text-xs font-medium leading-4 tracking-[0.4px] text-[#b89959]"
                  aria-label={t({ en: "Rated 5 out of 5", hi: "5 में से 5 रेटिंग" })}
                >
                  ★★★★★
                </p>
              </div>

              <h2 className="text-[22px] font-normal leading-7 text-[#3d3326]">{story.title}</h2>

              <div className="flex flex-col gap-3 text-sm font-normal leading-5 tracking-[0.25px] text-[#4a3d2e]">
                {story.quote.map((para, i) => (
                  <p key={i}>
                    {i === 0 && "\u201c"}
                    {para}
                    {i === story.quote.length - 1 && "\u201d"}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-start gap-2">
                {story.tags.map((tag) => (
                  <span
                    key={tag}
                    className="whitespace-nowrap rounded-full bg-[#f2ede3] px-3 py-1.5 text-[11px] font-normal leading-4 tracking-[0.5px] text-[#4a3d2e]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          </div>
        ))}
      </div>

      {/* Pagination dots: active dot is larger and gold, updates as you scroll */}
      <div className="-my-[18px] flex h-11 items-center" role="tablist" aria-label={t({ en: "Choose a story", hi: "कहानी चुनें" })}>
        {stories.map((story, idx) => (
          <button
            key={story.author}
            type="button"
            role="tab"
            aria-selected={idx === active}
            aria-label={t({ en: `Show story ${idx + 1} of ${stories.length}`, hi: `कहानी ${idx + 1} / ${stories.length} दिखाएँ` })}
            onClick={() => goTo(idx)}
            className="group grid h-11 w-8 place-items-center"
          >
            {/* the dot stays small; the button around it is big enough for a finger */}
            <span
              className={`rounded-full transition-all duration-300 ${
                idx === active ? "size-2 bg-[#b89959]" : "size-[5px] bg-[#d9ccb2] group-hover:bg-[#c4ad83]"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
