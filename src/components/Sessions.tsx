import { T } from "@/i18n/LanguageProvider";

const consultants = [
  {
    name: { en: "Dietician", hi: "डाइटीशियन" },
    detail: { en: "Personalized nutrition planning for balance, energy & prevention", hi: "संतुलन, ऊर्जा और बीमारियों से बचाव के लिए व्यक्तिगत पोषण योजना" },
  },
  {
    name: { en: "Yoga Therapist", hi: "योग थेरेपिस्ट" },
    detail: { en: "Therapeutic yoga & pranayama for strength, flexibility & vitality", hi: "ताकत, लचीलेपन और ऊर्जा के लिए थेरेप्यूटिक योग और प्राणायाम" },
  },
  {
    name: { en: "Doctor", hi: "डॉक्टर" },
    detail: { en: "Comprehensive health assessment, medical guidance for safe and sustainable transformation", hi: "संपूर्ण स्वास्थ्य जाँच, सुरक्षित और टिकाऊ बदलाव के लिए डॉक्टरी मार्गदर्शन" },
  },
  {
    name: { en: "Mind Coach", hi: "माइंड कोच" },
    detail: { en: "Stress management, sleep optimization & emotional wellness", hi: "तनाव संभालना, बेहतर नींद और भावनात्मक सेहत" },
  },
];

export default function Sessions() {
  return (
    <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#3d3326] px-6 py-11">
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #c99f6c 0, transparent 45%), radial-gradient(circle at 80% 60%, #f5edd8 0, transparent 45%)",
        }}
        aria-hidden
      />
      <div className="flex w-full max-w-2xl flex-col gap-5 text-white relative z-10">
        <h2 className="text-2xl font-bold leading-normal">
          <T en="6 Consultations Each (Every 15 Days) with:" hi="इन सभी के साथ 6-6 कंसल्टेशन (हर 15 दिन में):" />
        </h2>
        <ul className="flex flex-col gap-4">
          {consultants.map(({ name, detail }) => (
            <li key={name.en} className="flex gap-2.5 text-sm leading-relaxed">
              <span className="shrink-0">•</span>
              <p>
                <span className="font-bold"><T {...name} /></span> - <T {...detail} />
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
