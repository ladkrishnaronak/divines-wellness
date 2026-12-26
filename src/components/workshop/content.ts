import type { Text } from "@/i18n/LanguageProvider";

// All copy for the Thyroid Management Workshop page and its home page banner.
// English: the client's "Final Copy" file. Hindi: needs a native review before go-live.

export const program: Text = { en: "Divines Wellness Program", hi: "डिवाइन्स वेलनेस प्रोग्राम" };
export const title: Text = { en: "Thyroid Management Workshop", hi: "थायरॉइड मैनेजमेंट वर्कशॉप" };
export const tagline: Text = { en: "Understand Your Thyroid. Explore a More Integrated Approach.", hi: "अपने थायरॉइड को समझें। सेहत के लिए एक संपूर्ण और जुड़ा हुआ तरीका जानें।" };
export const dateAndMode: Text = { en: "8–9 January 2027 | Live Online", hi: "8–9 जनवरी 2027 | लाइव ऑनलाइन" };
export const dates: Text = { en: "8–9 January 2027", hi: "8–9 जनवरी 2027" };
export const weekdays: Text = { en: "Friday & Saturday", hi: "शुक्रवार और शनिवार" };
export const time: Text = { en: "7:00 AM – 9:00 AM IST", hi: "सुबह 7:00 – 9:00 बजे (IST)" };
export const liveOnline: Text = { en: "Live Online", hi: "लाइव ऑनलाइन" };
export const language: Text = { en: "Hindi", hi: "हिन्दी" };
export const languageNote: Text = { en: "with English medical terminology", hi: "मेडिकल शब्द अंग्रेज़ी में" };
export const included: Text = { en: "Both days and four exclusive bonus resources included.", hi: "दोनों दिन और चार खास बोनस शामिल हैं।" };
export const aboutTitle: Text = { en: "About the Workshop", hi: "वर्कशॉप के बारे में" };
export const aboutLead: Text = { en: "Learn, interact, practise and take home practical resources to support your wellness journey.", hi: "सीखें, बातचीत करें, अभ्यास करें और अपनी वेलनेस यात्रा में काम आने वाली उपयोगी सामग्री साथ ले जाएँ।" };
export const aboutParagraphs: Text[] = [
  { en: "Thyroid health involves more than just understanding your reports. Nutrition, physical activity, stress, sleep and everyday lifestyle habits are also important aspects of thyroid wellness.", hi: "थायरॉइड की सेहत का मतलब सिर्फ़ अपनी रिपोर्ट समझना नहीं है। पोषण, शारीरिक गतिविधि, तनाव, नींद और रोज़मर्रा की आदतें भी थायरॉइड की सेहत के अहम पहलू हैं।" },
  { en: "This two-day interactive workshop brings together medical insights, nutrition guidance, therapeutic yoga and mind-body practices through the collaborative approach of our Divines Wellness team. It is designed to help you develop a broader understanding of thyroid health and the different aspects that influence overall well-being.", hi: "दो दिन की इस इंटरैक्टिव वर्कशॉप में हमारी डिवाइन्स वेलनेस टीम मिलकर मेडिकल जानकारी, पोषण मार्गदर्शन, थेरेप्यूटिक योग और मन-शरीर के अभ्यास एक साथ लाती है। इसका उद्देश्य है कि आप थायरॉइड की सेहत और पूरे स्वास्थ्य पर असर डालने वाले अलग-अलग पहलुओं को बेहतर समझ सकें।" },
];
export const daysTitle: Text = { en: "Your Two-Day Workshop Experience", hi: "आपका दो दिन का वर्कशॉप अनुभव" };
export const bothDays: Text = { en: "Both days: 7:00 AM – 9:00 AM IST", hi: "दोनों दिन: सुबह 7:00 – 9:00 बजे (IST)" };

export type Session = { label: Text; title: Text; text: Text; image: string; alt: Text };
export type Day = { tab: Text; title: Text; date: Text; sessions: Session[] };
export const days: Day[] = [
  {
    tab: { en: "Day 01 | Friday", hi: "दिन 1 | शुक्रवार" },
    title: { en: "Understand & Experience", hi: "समझें और अनुभव करें" },
    date: { en: "8 January 2027", hi: "8 जनवरी 2027" },
    sessions: [
      { label: { en: "Session 1", hi: "सेशन 1" }, title: { en: "Medical Insights & Expert Interaction", hi: "मेडिकल जानकारी और विशेषज्ञ से बातचीत" }, text: { en: "A doctor-led session with interactive discussion and Q&A.", hi: "डॉक्टर के साथ सेशन, जिसमें चर्चा और सवाल-जवाब शामिल हैं।" }, image: "/images/workshop/doctor.jpg", alt: { en: "A doctor going through a report with a participant", hi: "एक डॉक्टर प्रतिभागी के साथ रिपोर्ट देखते हुए" } },
      { label: { en: "Session 2", hi: "सेशन 2" }, title: { en: "Therapeutic Yoga & Meditation", hi: "थेरेप्यूटिक योग और ध्यान" }, text: { en: "Guided asana practice followed by meditation and interaction.", hi: "मार्गदर्शन के साथ आसन अभ्यास, फिर ध्यान और बातचीत।" }, image: "/images/workshop/meditation.jpg", alt: { en: "A man meditating in a meadow", hi: "घास के मैदान में ध्यान करता एक व्यक्ति" } },
    ],
  },
  {
    tab: { en: "Day 02 | Saturday", hi: "दिन 2 | शनिवार" },
    title: { en: "Nourish & Transform", hi: "पोषण और बदलाव" },
    date: { en: "9 January 2027", hi: "9 जनवरी 2027" },
    sessions: [
      { label: { en: "Session 1", hi: "सेशन 1" }, title: { en: "Nutrition & Practical Wellness", hi: "पोषण और व्यावहारिक वेलनेस" }, text: { en: "An engaging nutrition session followed by practical activities and participant interaction.", hi: "पोषण पर रोचक सेशन, फिर व्यावहारिक गतिविधियाँ और प्रतिभागियों से बातचीत।" }, image: "/images/workshop/nutrition.jpg", alt: { en: "A plate of colourful fruit and vegetables", hi: "रंग-बिरंगे फलों और सब्ज़ियों की थाली" } },
      { label: { en: "Session 2", hi: "सेशन 2" }, title: { en: "Mind Coaching & Wellness", hi: "माइंड कोचिंग और वेलनेस" }, text: { en: "An interactive session exploring mind-body awareness and personal well-being.", hi: "मन-शरीर की जागरूकता और अपनी सेहत को समझने पर इंटरैक्टिव सेशन।" }, image: "/images/workshop/mind.jpg", alt: { en: "A woman with open arms at sunrise", hi: "सूर्योदय के समय बाँहें फैलाए एक महिला" } },
    ],
  },
];
export const heroAlt: Text = { en: "A woman sitting cross-legged with her hands at her neck, where the thyroid gland is highlighted", hi: "पालथी मारकर बैठी एक महिला, हाथ गर्दन पर, जहाँ थायरॉइड ग्रंथि उभारकर दिखाई गई है" };
export const whyTitle: Text = { en: "Why Should You Join?", hi: "आपको क्यों जुड़ना चाहिए?" };
export const reasons: { icon: string; text: Text }[] = [
  { icon: "thyroid", text: { en: "Understand thyroid basics & medical reports", hi: "थायरॉइड की बुनियादी बातें और मेडिकल रिपोर्ट समझें" } },
  { icon: "yoga", text: { en: "Experience therapeutic yoga and wellness activities", hi: "थेरेप्यूटिक योग और वेलनेस गतिविधियों का अनुभव करें" } },
  { icon: "nutrition", text: { en: "Explore nutrition & everyday food choices", hi: "पोषण और रोज़ के खान-पान को जानें" } },
  { icon: "stress", text: { en: "Manage daily stress better", hi: "रोज़ के तनाव को बेहतर संभालें" } },
  { icon: "team", text: { en: "Learn from wellness professionals", hi: "वेलनेस विशेषज्ञों से सीखें" } },
  { icon: "plan", text: { en: "Create a practical personal plan", hi: "अपने लिए एक व्यावहारिक योजना बनाएँ" } },
];
export const expertsTitle: Text = { en: "Meet Your Workshop Experts", hi: "वर्कशॉप के विशेषज्ञों से मिलिए" };
export const experts: { role: Text; name: Text; credentials: Text; image: string; position: string }[] = [
  { role: { en: "Founder", hi: "संस्थापक" }, name: { en: "Dr. Neha Solanki", hi: "डॉ. नेहा सोलंकी" }, credentials: { en: "Homoeopathic Physician & Wellness Expert", hi: "होम्योपैथिक चिकित्सक और वेलनेस विशेषज्ञ" }, image: "/images/workshop/expert-neha.jpg", position: "52% 50%" },
  { role: { en: "Co-Founder", hi: "सह-संस्थापक" }, name: { en: "Priyanka Patel", hi: "प्रियंका पटेल" }, credentials: { en: "Integrative Health Practitioner, Yoga Therapist & Life Coach", hi: "इंटीग्रेटिव हेल्थ प्रैक्टिशनर, योग थेरेपिस्ट और लाइफ कोच" }, image: "/images/workshop/expert-priyanka.jpg", position: "50% 50%" },
  { role: { en: "Director", hi: "निदेशक" }, name: { en: "Dr. Kiritkumar Solanki", hi: "डॉ. किरीटकुमार सोलंकी" }, credentials: { en: "MBBS, Occupational Health Physician & Mind Coach", hi: "MBBS, ऑक्यूपेशनल हेल्थ फिज़िशियन और माइंड कोच" }, image: "/images/workshop/expert-kiritkumar.jpg", position: "50% 50%" },
];
export const bonusTitle: Text = { en: "Four Exclusive Bonus Resources", hi: "चार खास बोनस" };
export const bonuses: { label: Text; title: Text; text: Text }[] = [
  { label: { en: "Bonus 01", hi: "बोनस 1" }, title: { en: "7-Day Thyroid Yoga Practice Series", hi: "7 दिन की थायरॉइड योग अभ्यास सीरीज़" }, text: { en: "Seven recorded YouTube yoga practice videos.", hi: "योग अभ्यास के सात रिकॉर्डेड YouTube वीडियो।" } },
  { label: { en: "Bonus 02", hi: "बोनस 2" }, title: { en: "Thyroid Management Guide", hi: "थायरॉइड मैनेजमेंट गाइड" }, text: { en: "An educational guide including nutrition guidance.", hi: "जानकारी देने वाली गाइड, पोषण मार्गदर्शन के साथ।" } },
  { label: { en: "Bonus 03", hi: "बोनस 3" }, title: { en: "Daily Wellness Habit Tracker", hi: "डेली वेलनेस हैबिट ट्रैकर" }, text: { en: "A practical resource to track daily wellness habits.", hi: "रोज़ की वेलनेस आदतों पर नज़र रखने का आसान साधन।" } },
  { label: { en: "Bonus 04", hi: "बोनस 4" }, title: { en: "Thyroid Wellness & Nutrition Journal", hi: "थायरॉइड वेलनेस और न्यूट्रिशन जर्नल" }, text: { en: "A journal to record nutrition, daily habits and wellness reflections.", hi: "पोषण, रोज़ की आदतें और वेलनेस से जुड़े विचार लिखने के लिए जर्नल।" } },
];
export const attendTitle: Text = { en: "Who Should Attend?", hi: "किसे शामिल होना चाहिए?" };
export const attendees: Text[] = [
  { en: "Individuals diagnosed with hypothyroidism or hyperthyroidism.", hi: "जिन्हें हाइपोथायरॉइडिज़्म या हाइपरथायरॉइडिज़्म का पता चला है।" },
  { en: "Individuals diagnosed with Hashimoto’s thyroiditis or Graves’ disease who want to understand their condition better.", hi: "जिन्हें हाशिमोटो थायरॉइडाइटिस या ग्रेव्स रोग का पता चला है और जो अपनी स्थिति को बेहतर समझना चाहते हैं।" },
  { en: "People interested in understanding thyroid health and its relationship with overall wellness.", hi: "जो थायरॉइड की सेहत और पूरे स्वास्थ्य से उसके संबंध को समझना चाहते हैं।" },
  { en: "Individuals seeking guidance on nutrition, weight and lifestyle.", hi: "जो पोषण, वज़न और जीवनशैली पर मार्गदर्शन चाहते हैं।" },
  { en: "Family members supporting someone with thyroid concerns.", hi: "परिवार के वे सदस्य जो थायरॉइड की समस्या वाले किसी अपने का साथ दे रहे हैं।" },
];
export const faqTitle: Text = { en: "Frequently Asked Questions", hi: "अक्सर पूछे जाने वाले प्रश्न" };
export const faqs: { q: Text; a: Text }[] = [
  { q: { en: "Will this workshop replace my medical treatment?", hi: "क्या यह वर्कशॉप मेरे इलाज की जगह ले सकती है?" }, a: { en: "No. This is an educational workshop and does not replace individual medical consultation, diagnosis or prescribed treatment. Continue your medication unless your treating doctor advises otherwise.", hi: "नहीं। यह जानकारी देने वाली वर्कशॉप है। यह डॉक्टर की व्यक्तिगत सलाह, जाँच या बताए गए इलाज की जगह नहीं लेती। जब तक आपका इलाज करने वाले डॉक्टर कुछ और न कहें, अपनी दवा जारी रखें।" } },
  { q: { en: "Is this an online workshop?", hi: "क्या यह ऑनलाइन वर्कशॉप है?" }, a: { en: "Yes. Both days will be conducted live online.", hi: "हाँ। दोनों दिन वर्कशॉप लाइव ऑनलाइन होगी।" } },
  { q: { en: "What is the workshop language?", hi: "वर्कशॉप की भाषा क्या है?" }, a: { en: "Primarily Hindi, with English medical terminology.", hi: "मुख्य रूप से हिन्दी, मेडिकल शब्द अंग्रेज़ी में।" } },
  { q: { en: "Should I attend both days?", hi: "क्या मुझे दोनों दिन शामिल होना चाहिए?" }, a: { en: "Yes. Both days are recommended for the complete learning experience.", hi: "हाँ। पूरी तरह सीखने के लिए दोनों दिन शामिल होने की सलाह दी जाती है।" } },
  { q: { en: "Will recordings be available?", hi: "क्या रिकॉर्डिंग मिलेगी?" }, a: { en: "Yes. Both workshop recordings will be available for three days after the workshop.", hi: "हाँ। दोनों दिनों की रिकॉर्डिंग वर्कशॉप के बाद तीन दिन तक उपलब्ध रहेगी।" } },
  { q: { en: "What bonus resources are included?", hi: "बोनस में क्या-क्या शामिल है?" }, a: { en: "Seven recorded yoga practice videos, a Thyroid Management Guide, a Daily Wellness Habit Tracker and a Thyroid Wellness & Nutrition Journal.", hi: "योग अभ्यास के सात रिकॉर्डेड वीडियो, थायरॉइड मैनेजमेंट गाइड, डेली वेलनेस हैबिट ट्रैकर और थायरॉइड वेलनेस और न्यूट्रिशन जर्नल।" } },
  { q: { en: "Will there be interaction with experts?", hi: "क्या विशेषज्ञों से बातचीत होगी?" }, a: { en: "Yes. Interactive discussions and Q&A are included.", hi: "हाँ। चर्चा और सवाल-जवाब शामिल हैं।" } },
];
export const registerTitle: Text = { en: "Registration", hi: "रजिस्ट्रेशन" };
export const feeLabel: Text = { en: "Registration fee", hi: "रजिस्ट्रेशन शुल्क" };
export const registerNote: Text = { en: "Complete your registration and payment of ₹499 using the registration link. The WhatsApp group invitation and joining instructions will be provided through the confirmed registration process.", hi: "रजिस्ट्रेशन लिंक से अपना रजिस्ट्रेशन और ₹499 का भुगतान पूरा करें। रजिस्ट्रेशन की पुष्टि होने पर WhatsApp ग्रुप का निमंत्रण और जुड़ने की जानकारी दी जाएगी।" };
export const registerButton: Text = { en: "Register Now", hi: "अभी रजिस्टर करें" };
export const footerName: Text = { en: "DIVINES WELLNESS PROGRAM", hi: "डिवाइन्स वेलनेस प्रोग्राम" };
export const footerLine: Text = { en: "A Wellness Initiative by THE DIVINES HEALTH", hi: "द डिवाइन्स हेल्थ की एक वेलनेस पहल" };
export const footerNote: Text = { en: "Educational workshop only. Continue prescribed medication and medical care as advised by your treating doctor.", hi: "यह सिर्फ़ जानकारी देने वाली वर्कशॉप है। अपने डॉक्टर की सलाह के अनुसार दवा और इलाज जारी रखें।" };
