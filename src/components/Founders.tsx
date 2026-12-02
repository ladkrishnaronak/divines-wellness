"use client";

import Link from "next/link";
import { useState } from "react";
import { useLang } from "@/i18n/LanguageProvider";

// Copy and styles follow Figma "Founders" (node 7:104) → Persona Cards 426:1024 / 426:1035.
const founders = [
  {
    eyebrow: "Founder",
    name: "Dr. Neha Solanki",
    role: "Homeopathic Physician & Wellness Expert",
    file: "founder-neha.jpg",
    bio: [
      "Dr. Neha Solanki's journey began as a homeopathic physician, but a crucial realization shifted her entire approach: medicines alone couldn't heal the chronic lifestyle disorders consuming her patients' lives. When she began practicing yoga alongside her medical work in 2007, she discovered the remarkable healing potential of combining medical guidance with holistic practices and lifestyle transformation.",
      "This insight inspired the creation of the Divines Wellness Program—a space where medical expertise meets yoga, nutrition, and mind coaching. Dr. Neha's mission is to empower people to nurture their own health and achieve sustainable, long-term wellness. She believes that true healing doesn't come from quick fixes; it begins at the root.",
    ],
    quote: "True healing begins at the root.",
    hi: {
      eyebrow: "संस्थापक",
      name: "डॉ. नेहा सोलंकी",
      role: "होम्योपैथिक चिकित्सक और वेलनेस विशेषज्ञ",
      bio: [
        "डॉ. नेहा सोलंकी ने अपना सफ़र एक होम्योपैथिक चिकित्सक के रूप में शुरू किया, लेकिन एक अहम एहसास ने उनका पूरा नज़रिया बदल दिया: सिर्फ़ दवाइयाँ उन लंबी चलने वाली लाइफस्टाइल बीमारियों को ठीक नहीं कर पा रही थीं, जो उनके मरीज़ों की ज़िंदगी पर हावी थीं। 2007 में जब उन्होंने अपने मेडिकल काम के साथ योग का अभ्यास शुरू किया, तो उन्होंने देखा कि डॉक्टरी मार्गदर्शन को होलिस्टिक अभ्यास और जीवनशैली में बदलाव के साथ जोड़ने से ठीक होने की कितनी बड़ी संभावना है।",
        "इसी सोच से डिवाइन्स वेलनेस प्रोग्राम की शुरुआत हुई—एक ऐसी जगह जहाँ मेडिकल विशेषज्ञता, योग, पोषण और माइंड कोचिंग एक साथ मिलते हैं। डॉ. नेहा का मिशन है लोगों को अपनी सेहत की देखभाल खुद करने और लंबे समय तक टिकने वाली अच्छी सेहत पाने में सक्षम बनाना। उनका मानना है कि सच्ची हीलिंग किसी झटपट उपाय से नहीं आती; वह जड़ से शुरू होती है।",
      ],
      quote: "सच्ची हीलिंग जड़ से शुरू होती है।",
    },
    spacedParagraphs: false, // Figma: paragraphs run on with no blank line
  },
  {
    eyebrow: "Co-Founder",
    name: "Priyanka Patel",
    role: "Integrative Health Practitioner, Yoga Therapist & Life Coach",
    file: "founder-priyanka.jpg",
    bio: [
      "Priyanka Patel’s journey into wellness began with her own struggle. At 20, during her first year of architecture school, she was diagnosed with severe hyperthyroidism, forcing her to pause her studies and focus on recovery. It was during this difficult chapter that she discovered yoga. With medical guidance, dedicated practice, and conscious lifestyle changes, she gradually regained her strength, balance, and confidence, eventually completing her architecture degree. The experience gave her a profound understanding of the connection between the body, mind, lifestyle, and emotional well-being.",
      "When her health challenges resurfaced years later, Priyanka chose to go deeper into yoga and holistic wellness, transforming her personal journey into a purpose. This became the foundation of The Divine Wellness, where she brings together professional knowledge and lived experience to guide people towards greater health, balance, and self-awareness. Her mission is deeply personal: to share the knowledge and wisdom she has gained through her own journey, so that others can move towards healing, recovery, and their own inner strength. For Priyanka, wellness is not simply a profession—it is a lifelong commitment to making meaningful healing knowledge accessible to everyone she has the opportunity to guide.",
    ],
    quote: "True healing begins at the root.",
    hi: {
      eyebrow: "सह-संस्थापक",
      name: "प्रियंका पटेल",
      role: "इंटीग्रेटिव हेल्थ प्रैक्टिशनर, योग थेरेपिस्ट और लाइफ कोच",
      bio: [
        "प्रियंका पटेल का वेलनेस की ओर सफ़र उनके अपने संघर्ष से शुरू हुआ। 20 साल की उम्र में, आर्किटेक्चर कॉलेज के पहले साल में, उन्हें गंभीर हाइपरथायरॉइडिज़्म का पता चला, जिसकी वजह से उन्हें पढ़ाई रोककर ठीक होने पर ध्यान देना पड़ा। इसी मुश्किल दौर में उन्होंने योग को अपनाया। डॉक्टरी मार्गदर्शन, लगन से किए गए अभ्यास और सोच-समझकर किए गए जीवनशैली के बदलावों से उन्होंने धीरे-धीरे अपनी ताकत, संतुलन और आत्मविश्वास वापस पाया, और आखिरकार अपनी आर्किटेक्चर की डिग्री पूरी की। इस अनुभव ने उन्हें शरीर, मन, जीवनशैली और भावनात्मक सेहत के बीच के गहरे रिश्ते की समझ दी।",
        "जब सालों बाद उनकी सेहत की परेशानियाँ फिर लौटीं, तो प्रियंका ने योग और होलिस्टिक वेलनेस में और गहराई से उतरने का फ़ैसला किया और अपने निजी सफ़र को एक उद्देश्य में बदल दिया। यही The Divine Wellness की नींव बनी, जहाँ वे अपने पेशेवर ज्ञान और अपने जिए हुए अनुभव को साथ लाकर लोगों को बेहतर सेहत, संतुलन और आत्म-जागरूकता की ओर ले जाती हैं। उनका मिशन बहुत निजी है: अपने सफ़र से मिला ज्ञान और समझ दूसरों के साथ बाँटना, ताकि वे भी हीलिंग, रिकवरी और अपनी भीतरी ताकत की ओर बढ़ सकें। प्रियंका के लिए वेलनेस सिर्फ़ एक पेशा नहीं—यह जीवनभर का संकल्प है कि वे जिन भी लोगों का मार्गदर्शन करें, उन तक हीलिंग का सार्थक ज्ञान पहुँचे।",
      ],
      quote: "सच्ची हीलिंग जड़ से शुरू होती है।",
    },
    spacedParagraphs: true, // Figma: one blank line between the two paragraphs
  },
  {
    eyebrow: "Director",
    name: "Dr. Kiritkumar Solanki",
    role: "MBBS, Occupational Health Physician & Mind Coach",
    file: "founder-kiritkumar-crop.jpg",
    // Cropped to the real photo only (the original had stretched, smeared sides). Replace with the client's original photo when available.
    objectPosition: "50% 25%",
    bio: [
      "With a journey in lifestyle health dating back to 2004, Dr. Kiritkumar Solanki brings extensive experience in corporate healthcare across four multinational companies (MNCs). As an MBBS physician and lifelong yoga practitioner, he understands the deep connection between workplace well-being, lifestyle choices, and long-term health.",
      "Combining medical expertise with yoga, individual counselling, corporate group sessions, and mind coaching, Dr. Solanki empowers individuals to prevent and manage lifestyle diseases through greater self-awareness and sustainable lifestyle changes. At The Divines Wellness, his mission is to promote holistic well-being by addressing the root causes of ill health and helping people lead healthier, more balanced lives.",
    ],
    quote: "True healing begins at the root.",
    hi: {
      eyebrow: "निदेशक",
      name: "डॉ. किरीटकुमार सोलंकी",
      role: "MBBS, ऑक्यूपेशनल हेल्थ फिज़िशियन और माइंड कोच",
      bio: [
        "2004 से लाइफस्टाइल हेल्थ के क्षेत्र में काम कर रहे डॉ. किरीटकुमार सोलंकी के पास चार बहुराष्ट्रीय कंपनियों (MNCs) में कॉर्पोरेट हेल्थकेयर का लंबा अनुभव है। एक MBBS डॉक्टर और जीवनभर योग का अभ्यास करने वाले के रूप में, वे काम की जगह की सेहत, जीवनशैली के चुनाव और लंबे समय की सेहत के बीच के गहरे संबंध को समझते हैं।",
        "मेडिकल विशेषज्ञता को योग, व्यक्तिगत काउंसलिंग, कॉर्पोरेट ग्रुप सेशन और माइंड कोचिंग के साथ जोड़कर, डॉ. सोलंकी लोगों को ज़्यादा आत्म-जागरूकता और टिकाऊ जीवनशैली बदलावों के ज़रिए लाइफस्टाइल बीमारियों से बचने और उन्हें संभालने में सक्षम बनाते हैं। The Divines Wellness में उनका मिशन है बीमारी की जड़ के कारणों पर काम करके होलिस्टिक सेहत को बढ़ावा देना और लोगों को ज़्यादा स्वस्थ, संतुलित जीवन जीने में मदद करना।",
      ],
      quote: "सच्ची हीलिंग जड़ से शुरू होती है।",
    },
    spacedParagraphs: true,
  },
];

export default function Founders() {
  const { lang, t } = useLang();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section
      id="stories"
      className="flex w-full flex-col items-center justify-center gap-7 bg-[#fffcf7] px-6 pb-10 pt-11"
    >
      <h2 className="w-full max-w-lg text-2xl font-semibold leading-[1.3] tracking-[-0.2px] text-[#1a140f]">
        {t({ en: "Meet The Founders", hi: "संस्थापकों से मिलिए" })}
      </h2>
      <p className="w-full max-w-md text-center text-sm font-normal leading-5 tracking-[0.25px] text-[#2e261c]">
        {t({
          en: "They didn't just study wellness - they lived it. Two doctors who healed from within, now guiding you to do the same.",
          hi: "उन्होंने वेलनेस सिर्फ़ पढ़ा नहीं, उसे जिया है। दो डॉक्टर, जो खुद भीतर से ठीक हुए, अब आपको भी यही राह दिखा रहे हैं।",
        })}
      </p>

      <div className="grid w-full max-w-lg grid-cols-1 items-start gap-4">
        {founders.map((f) => (lang === "hi" ? { ...f, ...f.hi } : f)).map((founder, idx) => {
          const isOpen = expandedId === idx;
          return (
            <article
              key={founder.file}
              className="flex w-full flex-col overflow-hidden rounded-[20px] border border-[#ebe3cf] bg-white shadow-[0px_8px_24px_0px_rgba(61,50,38,0.06)]"
            >
              {/* Photo is flush with the card edges; the card's own radius rounds the top */}
              <div className="h-[193px] w-full shrink-0 overflow-hidden">
                <img
                  src={`/images/${founder.file}`}
                  alt={founder.name}
                  className="size-full object-cover"
                  style={founder.objectPosition ? { objectPosition: founder.objectPosition } : undefined}
                />
              </div>

              <div className="flex w-full flex-col gap-2.5 p-5 pb-6">
                <p className="text-[11px] font-normal leading-4 tracking-[0.5px] text-[#594724]">{founder.eyebrow}</p>
                <h3 className="text-xl font-semibold leading-[1.4] text-[#1a140f]">{founder.name}</h3>
                <p className="text-sm font-normal leading-5 tracking-[0.25px] text-[#544738]">{founder.role}</p>
                <div className="h-px w-full bg-[#ebe3cf]" />

                <div
                  id={`founder-bio-${idx}`}
                  className="flex flex-col text-sm font-normal leading-5 tracking-[0.25px] text-[#2e261c]"
                >
                  {isOpen ? (
                    <>
                      {founder.bio.map((para, pIdx) => (
                        <p key={para.slice(0, 24)} className={pIdx > 0 && founder.spacedParagraphs ? "mt-5" : ""}>
                          {para}
                        </p>
                      ))}
                      <p className="mt-4 italic text-[#7a6642]">&ldquo;{founder.quote}&rdquo;</p>
                    </>
                  ) : (
                    // 3 lines, last line fades out instead of an ellipsis
                    <p
                      className="max-h-[60px] overflow-hidden"
                      style={{
                        WebkitMaskImage: "linear-gradient(to bottom, #000 30px, transparent 60px)",
                        maskImage: "linear-gradient(to bottom, #000 30px, transparent 60px)",
                      }}
                    >
                      {founder.bio[0]}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  aria-controls={`founder-bio-${idx}`}
                  className="mt-1 inline-flex w-fit items-center gap-1 text-left text-sm font-semibold leading-5 tracking-[0.1px] text-[#7a6642] hover:underline"
                >
                  {isOpen ? t({ en: "Show less", hi: "कम दिखाएँ" }) : t({ en: "Read more", hi: "और पढ़ें" })}
                  {/* Chevron = expand/collapse in place (an arrow would suggest scrolling) */}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className={`transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <p className="w-full max-w-md text-center text-sm font-normal leading-5 tracking-[0.25px] text-[#2e261c]">
        &ldquo;{t({ en: "Step into a healthier future-where prevention, balance, and vitality become your way of life.", hi: "एक स्वस्थ भविष्य की ओर कदम बढ़ाइए—जहाँ बीमारियों से बचाव, संतुलन और ऊर्जा आपके जीने का तरीका बन जाएं।" })}&rdquo;
      </p>

      <div id="enroll" className="flex h-[45px] w-full max-w-lg gap-3">
        <Link
          href="/stories"
          className="flex flex-1 items-center justify-center rounded-[16px] border-[1.5px] border-[#3d3326] bg-[#fffcf7] text-sm font-semibold leading-[1.4] tracking-[0.2px] text-[#1a140f] transition-colors hover:bg-[#3d3326] hover:text-white"
        >
          {t({ en: "Explore Stories", hi: "कहानियाँ देखें" })}
        </Link>
        <Link
          href="/enroll"
          className="flex flex-1 items-center justify-center rounded-[16px] bg-[#3d3326] text-sm font-semibold leading-[1.4] tracking-[0.2px] text-white transition-colors hover:bg-[#2a1f19]"
        >
          {t({ en: "Enroll Now", hi: "अभी जुड़ें" })}
        </Link>
      </div>
    </section>
  );
}
