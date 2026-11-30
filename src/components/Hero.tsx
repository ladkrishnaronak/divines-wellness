import HeroVideo from "@/components/HeroVideo";
import { T } from "@/i18n/LanguageProvider";

export default function Hero() {
  return (
    <section className="w-full bg-[#f5edde] flex justify-center px-4 pt-[10px] rounded-b-[16px]">
      <div className="flex w-full max-w-6xl flex-col items-center justify-center">
        {/* Hero video: full width of the centre column, with a 16px margin each side */}
        <div className="flex w-full flex-col items-center">
          <div className="relative w-full overflow-hidden rounded-[16px]">
            <HeroVideo
              src="/videos/hero.mp4"
              poster="/images/hero-transformation.png"
              title="What we do, in a simple format"
            />
          </div>
          <p className="w-full text-center text-xs font-medium leading-4 tracking-[0.5px] text-[#2e261c]">
            <T en="Watch: What we do in simple format" hi="देखें: हम क्या करते हैं, आसान शब्दों में" />
          </p>
        </div>

        {/* Content: same width as the video above */}
        <div className="flex w-full flex-col gap-4 items-center text-center pb-[15px] pt-[10px]">
          <h1 className="w-full text-[32px] font-extrabold text-[#1a140f] leading-[1.2] tracking-[-0.5px]">
            <T en="Divines Wellness Program" hi="डिवाइन्स वेलनेस प्रोग्राम" />
          </h1>

          <p className="w-full text-lg leading-6 tracking-[0.15px] font-bold text-[#1a140f]">
            <T en={"\"A More Integrated Approach to Your Well being.\""} hi={"\"आपकी सेहत के लिए एक संपूर्ण और जुड़ा हुआ तरीका।\""} />
          </p>

          <p className="w-full text-base font-medium leading-6 tracking-[0.5px] text-[#2e261c]">
            <T
              en="A personalised 3-month journey bringing together medical guidance, nutrition, yoga therapy, and mind coaching — thoughtfully designed to support those navigating autoimmune and lifestyle-related conditions, with a focus on recovery, balance, and long-term well-being."
              hi="आपके लिए खास तौर पर बनाई गई 3 महीने की यात्रा, जिसमें डॉक्टरी सलाह, पोषण (न्यूट्रिशन), योग थेरेपी और माइंड कोचिंग एक साथ मिलती हैं। यह ऑटोइम्यून और लाइफस्टाइल से जुड़ी बीमारियों से जूझ रहे लोगों के लिए सोच-समझकर बनाई गई है, जिसमें रिकवरी, संतुलन और लंबे समय तक अच्छी सेहत पर ध्यान दिया जाता है।"
            />
          </p>
        </div>
      </div>
    </section>
  );
}