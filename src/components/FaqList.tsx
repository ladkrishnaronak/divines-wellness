"use client";

import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";

// NOTE: Questions come from the Figma design (node 25:2).
// Answers are drafts written from known program details and need
// review/replacement by the Divines Wellness team before launch.
const faqs = [
  {
    q: "What is the Divines Wellness Program (DWP)?",
    a: "DWP is a 3-month personalized wellness journey that combines medical guidance, nutrition, yoga therapy, and mind coaching. It is structured around four pillars — Foundation, Vitality, Balance, and Liberation — to help you address the root causes of lifestyle and autoimmune conditions rather than only their symptoms.",
  },
  {
    q: "Who can join the DWP?",
    a: "The program is open to adults who want to reset their lifestyle and take a preventive, holistic approach to their health. If you are managing an existing medical condition, we ask that you continue working with your treating doctor alongside the program.",
  },
  {
    q: "What is the duration of the program?",
    a: "The program runs for 3 months, with consultations every 15 days and continuous support in between.",
  },
  {
    q: "What is included in the DWP?",
    a: "You receive personalized nutrition planning, therapeutic yoga and pranayama, a comprehensive health assessment with medical guidance, and stress management, sleep optimization and emotional wellness coaching.",
  },
  {
    q: "How many consultations are provided?",
    a: "Six consultations, scheduled every 15 days across the 3 months, in each area of the program.",
  },
  {
    q: "Is DWP only a weight-loss program?",
    a: "No. Weight regulation is one possible outcome, but the program's focus is broader — restoring gut health and energy, regulating stress and hormones, and building habits you can sustain long term.",
  },
  {
    q: "Will I definitely lose weight after joining DWP?",
    a: "We cannot promise a specific weight outcome. Results vary from person to person depending on your starting point, your medical history, and how consistently you follow your personalized plan.",
  },
  {
    q: "Can a person with diabetes or high blood pressure join DWP?",
    a: "Yes, and many participants do. Please tell us about your condition during the initial health assessment, and continue under the care of your treating doctor throughout the program.",
  },
  {
    q: "Can I stop my medicines after joining DWP?",
    a: "No. Never stop or change prescribed medication on your own. Any change to your medication is a decision for your treating doctor to make, based on their assessment of your progress.",
  },
  {
    q: "Do I need to be physically fit to join the program?",
    a: "No. Yoga and movement sessions are adapted to your current ability and health status. The program meets you where you are.",
  },
  {
    q: "What type of Yoga is included in the program?",
    a: "Therapeutic yoga and pranayama, selected and paced for your individual needs rather than a fixed class format — with an emphasis on strength, flexibility, and breath work.",
  },
  {
    q: "Will I receive a personalized diet plan?",
    a: "Yes. Nutrition planning is tailored to your assessment, your health goals, and your food preferences and routine.",
  },
  {
    q: "Why is Mind Coaching included in the program?",
    a: "Stress, sleep, and emotional patterns directly affect hormones, digestion, and energy. Addressing them alongside nutrition and movement is what makes the changes hold.",
  },
  {
    q: "How much time do I need to spend every day?",
    a: "Daily practice is designed to fit a working routine. Your exact commitment is agreed during your assessment so the plan is realistic for your schedule.",
  },
  {
    q: "What happens if I miss a session or consultation?",
    a: "Reach out to the team and we will work with you to reschedule. Consistency matters more than perfection — missing one session does not undo your progress.",
  },
  {
    q: "Can I join DWP after the program has already started?",
    a: "Because each journey is personalized and begins with your own assessment, your 3 months start when you do. Contact us to find out about the next available intake.",
  },
  {
    q: "Will my health progress be monitored?",
    a: "Yes. Baseline measurements are taken during the Foundation phase, and your progress is reviewed at each consultation across the 3 months.",
  },
  {
    q: "What results can I expect from DWP?",
    a: "Participants commonly report improved digestion and sustained energy, better sleep, steadier mood, and more confidence managing their own health. Individual results vary.",
  },
  {
    q: "Is DWP a replacement for medical treatment?",
    a: "No. DWP works alongside your medical care, not instead of it. Continue seeing your doctor and following their treatment plan.",
  },
  {
    q: "What is the most important factor for success in DWP?",
    a: "Consistency. The participants who see the most change are the ones who stay engaged with their plan and communicate openly with their guides.",
  },
];

// Hindi, in the same order as `faqs` above (from the translation doc).
const faqsHi = [
  { q: "डिवाइन्स वेलनेस प्रोग्राम (DWP) क्या है?", a: "DWP 3 महीने की एक व्यक्तिगत वेलनेस यात्रा है, जिसमें डॉक्टरी मार्गदर्शन, पोषण, योग थेरेपी और माइंड कोचिंग एक साथ मिलते हैं। यह चार स्तंभों — नींव, ऊर्जा, संतुलन और मुक्ति — पर आधारित है, ताकि लाइफस्टाइल और ऑटोइम्यून बीमारियों के सिर्फ़ लक्षणों पर नहीं, बल्कि उनकी जड़ पर काम किया जा सके।" },
  { q: "DWP में कौन जुड़ सकता है?", a: "यह प्रोग्राम उन सभी वयस्कों के लिए है जो अपनी जीवनशैली को फिर से सही दिशा देना चाहते हैं और अपनी सेहत के लिए बचाव वाला, होलिस्टिक तरीका अपनाना चाहते हैं। अगर आपको पहले से कोई बीमारी है, तो प्रोग्राम के साथ-साथ अपने डॉक्टर से इलाज जारी रखें।" },
  { q: "प्रोग्राम कितने समय का है?", a: "प्रोग्राम 3 महीने का है, जिसमें हर 15 दिन में कंसल्टेशन होता है और बीच के समय में भी लगातार सहयोग मिलता है।" },
  { q: "DWP में क्या-क्या शामिल है?", a: "आपको व्यक्तिगत पोषण योजना, थेरेप्यूटिक योग और प्राणायाम, डॉक्टरी मार्गदर्शन के साथ संपूर्ण स्वास्थ्य जाँच, और तनाव संभालने, बेहतर नींद व भावनात्मक सेहत के लिए कोचिंग मिलती है।" },
  { q: "कितने कंसल्टेशन मिलते हैं?", a: "प्रोग्राम के हर क्षेत्र में छह कंसल्टेशन, जो 3 महीनों में हर 15 दिन पर होते हैं।" },
  { q: "क्या DWP सिर्फ़ वज़न घटाने का प्रोग्राम है?", a: "नहीं। वज़न पर नियंत्रण इसका एक संभावित नतीजा है, लेकिन प्रोग्राम का फोकस इससे कहीं बड़ा है — पेट की सेहत और ऊर्जा को वापस लाना, तनाव और हार्मोन्स को संतुलित करना, और ऐसी आदतें बनाना जिन्हें आप लंबे समय तक निभा सकें।" },
  { q: "क्या DWP जॉइन करने के बाद मेरा वज़न ज़रूर घटेगा?", a: "हम वज़न के किसी तय नतीजे का वादा नहीं कर सकते। नतीजे हर व्यक्ति में अलग होते हैं — यह आपकी शुरुआती स्थिति, आपकी मेडिकल हिस्ट्री और आप अपने व्यक्तिगत प्लान को कितनी नियमितता से अपनाते हैं, इस पर निर्भर करता है।" },
  { q: "क्या डायबिटीज़ या हाई ब्लड प्रेशर वाला व्यक्ति DWP में जुड़ सकता है?", a: "हाँ, और कई लोग जुड़ते भी हैं। शुरुआती स्वास्थ्य जाँच के समय हमें अपनी बीमारी के बारे में बताएँ, और पूरे प्रोग्राम के दौरान अपने डॉक्टर की देखरेख में रहें।" },
  { q: "क्या DWP जॉइन करने के बाद मैं अपनी दवाइयाँ बंद कर सकता/सकती हूँ?", a: "नहीं। डॉक्टर की लिखी दवा को कभी भी खुद से बंद या कम-ज़्यादा न करें। दवा में कोई भी बदलाव आपके डॉक्टर ही आपकी प्रगति को देखकर तय करेंगे।" },
  { q: "क्या प्रोग्राम में जुड़ने के लिए शारीरिक रूप से फ़िट होना ज़रूरी है?", a: "नहीं। योग और व्यायाम के सेशन आपकी मौजूदा क्षमता और सेहत के हिसाब से ढाले जाते हैं। आप जहाँ हैं, प्रोग्राम वहीं से शुरू होता है।" },
  { q: "प्रोग्राम में किस तरह का योग शामिल है?", a: "थेरेप्यूटिक योग और प्राणायाम, जो किसी तय क्लास के बजाय आपकी व्यक्तिगत ज़रूरतों के हिसाब से चुने और ढाले जाते हैं — जिसमें ताकत, लचीलेपन और साँस के अभ्यास पर खास ध्यान होता है।" },
  { q: "क्या मुझे व्यक्तिगत डाइट प्लान मिलेगा?", a: "हाँ। पोषण योजना आपकी जाँच, आपके सेहत के लक्ष्यों, और आपकी खाने की पसंद व दिनचर्या के हिसाब से बनाई जाती है।" },
  { q: "प्रोग्राम में माइंड कोचिंग क्यों शामिल है?", a: "तनाव, नींद और भावनाओं का सीधा असर हार्मोन्स, पाचन और ऊर्जा पर पड़ता है। पोषण और व्यायाम के साथ-साथ इन पर काम करने से ही बदलाव टिकते हैं।" },
  { q: "मुझे रोज़ कितना समय देना होगा?", a: "रोज़ का अभ्यास इस तरह बनाया गया है कि वह काम-काज वाली दिनचर्या में फिट हो जाए। आपको कितना समय देना है, यह आपकी जाँच के दौरान तय किया जाता है, ताकि प्लान आपके शेड्यूल के हिसाब से व्यावहारिक हो।" },
  { q: "अगर मेरा कोई सेशन या कंसल्टेशन छूट जाए तो क्या होगा?", a: "टीम से संपर्क करें, हम आपके साथ मिलकर नया समय तय करेंगे। परफ़ेक्ट होने से ज़्यादा ज़रूरी है नियमित रहना — एक सेशन छूटने से आपकी प्रगति खत्म नहीं होती।" },
  { q: "क्या प्रोग्राम शुरू हो जाने के बाद भी मैं DWP में जुड़ सकता/सकती हूँ?", a: "क्योंकि हर यात्रा व्यक्तिगत होती है और आपकी अपनी जाँच से शुरू होती है, आपके 3 महीने तभी शुरू होते हैं जब आप जुड़ते हैं। अगले उपलब्ध बैच के बारे में जानने के लिए हमसे संपर्क करें।" },
  { q: "क्या मेरी सेहत की प्रगति पर नज़र रखी जाएगी?", a: "हाँ। नींव चरण में शुरुआती माप लिए जाते हैं, और 3 महीनों में हर कंसल्टेशन पर आपकी प्रगति की समीक्षा की जाती है।" },
  { q: "DWP से मैं किस तरह के नतीजों की उम्मीद कर सकता/सकती हूँ?", a: "प्रतिभागी अक्सर बेहतर पाचन, दिनभर बनी रहने वाली ऊर्जा, बेहतर नींद, ज़्यादा स्थिर मूड और अपनी सेहत खुद संभालने में ज़्यादा आत्मविश्वास महसूस करते हैं। हर व्यक्ति के नतीजे अलग हो सकते हैं।" },
  { q: "क्या DWP डॉक्टरी इलाज की जगह ले सकता है?", a: "नहीं। DWP आपके डॉक्टरी इलाज के साथ काम करता है, उसकी जगह नहीं। अपने डॉक्टर से मिलते रहें और उनका बताया इलाज जारी रखें।" },
  { q: "DWP में सफलता के लिए सबसे ज़रूरी चीज़ क्या है?", a: "नियमितता। सबसे ज़्यादा बदलाव उन्हीं लोगों में दिखता है जो अपने प्लान से जुड़े रहते हैं और अपने गाइड्स से खुलकर बात करते हैं।" },
];

export default function FaqList() {
  const { lang, t } = useLang();
  const list = lang === "hi" ? faqsHi : faqs;
  const [query, setQuery] = useState("");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const normalized = query.trim().toLowerCase();
  const visible = normalized
    ? list.filter(
        (f) =>
          f.q.toLowerCase().includes(normalized) || f.a.toLowerCase().includes(normalized)
      )
    : list;

  return (
    <>
      {/* Search */}
      <div className="flex w-full max-w-md items-start justify-center px-6 pb-7">
        <div className="flex w-full flex-1 items-center gap-2.5 rounded-[12px] border border-[#b8a180] bg-[#fffcf7] px-3.5 py-3">
          <Search size={18} strokeWidth={2} className="shrink-0 text-[#594d3d]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ en: "Search FAQs...", hi: "सवाल खोजें..." })}
            aria-label={t({ en: "Search frequently asked questions", hi: "अक्सर पूछे जाने वाले सवाल खोजें" })}
            className="w-full bg-transparent text-base font-semibold leading-5 tracking-[0.1px] text-[#2e261c] outline-none placeholder:text-[#594d3d]"
          />
        </div>
      </div>

      {/* Accordion list */}
      <div className="flex w-full max-w-md flex-col gap-2.5 px-6 pb-10">
        {visible.length === 0 && (
          <p className="py-8 text-center text-sm text-[#7d6e5e]">
            {lang === "hi" ? (
              <>&ldquo;{query}&rdquo; से मिलता कोई सवाल नहीं मिला। कोई दूसरा शब्द आज़माएँ।</>
            ) : (
              <>No questions match &ldquo;{query}&rdquo;. Try a different word.</>
            )}
          </p>
        )}

        {visible.map((faq) => {
          const realIndex = list.indexOf(faq);
          const isOpen = openIndex === realIndex;

          return (
            <div
              key={faq.q}
              className="overflow-hidden rounded-[14px] border border-[#7a6542] bg-[#fffdf8] shadow-[0px_2px_6px_0px_rgba(0,0,0,0.04)]"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? null : realIndex)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 p-[18px] text-left"
              >
                <span className="text-[13px] font-semibold leading-[1.4] text-[#2e261c]">{faq.q}</span>
                <ChevronDown
                  size={16}
                  strokeWidth={2}
                  className={`size-4 shrink-0 text-[#2e261c] transition-transform duration-200 ${
 isOpen ? "rotate-180" : ""
 }`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-[#e8d9be] px-[18px] pb-[18px] pt-3.5">
                  <p className="text-[13px] leading-[1.6] text-[#2e261c]">{faq.a}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </>
  );
}
