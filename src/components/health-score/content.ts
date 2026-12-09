// My Health Score — client content in English and Hindi. Edit wording here only.
// Hindi should be reviewed by a native speaker before launch.

export type Lang = "en" | "hi";

export const I18N = {
en:{
 overline:"Wellness self-assessment · Divines Wellness Program",
 h1:"Know your health score",
 facts:"10 statements · 2 minutes · Personalized result",
 caption:"Grows with every answer",
 introBody:"Rate 10 statements from 0 to 10, based on how well each one describes your current health. You'll get your wellness score out of 100.",
 rateH:"How to rate",
 rate0:"Strongly disagree · not true for me",
 rate10:"Strongly agree · completely true for me",
 start:"Check your health score →",
 disclaimerShort:"A wellness self-assessment, not a medical diagnosis.",
 demo:"Prototype: fill sample answers",
 goBack:"Go back",
 stmtOf:(i: number)=>`Statement ${i} of 10`,
 guideQ:"Choose one number from 0–10 to continue.",
 review:"Review my answers",
 ready:"Ready to bloom",
 allAnswered:"All 10 answered",
 where:"Where should we send your result?",
 required:"Fields marked * are required.",
 nameL:"Full name *", nameP:"Your name",
 emailL:"Email address *", emailP:"e.g. name@example.com",
 waL:"WhatsApp number", optional:"(optional)", waP:"10-digit mobile number",
 waHint:"Add it only if you’d like us to follow up on WhatsApp.",
 consent:"Email me my result. If I add my WhatsApp number, The Divines Health may message me there too.",
 reveal:"Reveal my score",
 eName:"Please enter your full name.",
 eEmailEmpty:"Please enter your email address so we can send your result.",
 eEmailBad:"Please check your email address, e.g. name@example.com.",
 eWa:"Please enter a 10-digit mobile number, or leave this empty.",
 eConsent:"Please tick the box so we can email your result.",
 yourScore:(n: string)=>n?`${n}, your wellness score`:"Your wellness score",
 scoreLbl:(l: string)=>`Score ${l}`,
 areas:"Your 10 areas", startHere:"START HERE",
 todoH:"What should you do next?",
 helpH:"How can The Divines Wellness Program help?",
 services:["Doctor consultation","Nutrition guidance","Therapeutic yoga","Mind coaching"],
 nextStep:"Your next step",
 book:"Book your consultation", wa:"Ask about the program on WhatsApp", retake:"Retake the assessment",
 gateH:"Before you message us", gateP:"These two steps answer most questions:",
 gate1T:"Book a 1:1 consultation", gate1S:"A 30-minute personal call with our expert",
 gate2T:"See the program details", gate2S:"The 3-month journey and its pillars, on our home page",
 gateWaL:"Prefer a personal touch?", gateWa:"Message us on WhatsApp",
 sent:(e: string)=>`Your result has been sent to ${e}`,
 sending:"Sending your result…",
 saved:"Your result is saved. Our team will share it with you soon.",
 sendErr:"We couldn't save your result just now. Please take a screenshot of this page or WhatsApp us.",
 disclaimer:"This score reflects your own answers about your current well-being. It is not a medical diagnosis.",
 plantAria:(n: number, b: number)=>`Plant with ${n} of 10 leaves${b?` and ${b} flowers`:""}`,
 QS:[
  ["Digestion","My bowels clear comfortably and regularly in the morning, without excessive straining."],
  ["Healthy weight","My body weight is appropriate for my health, body composition, and individual needs."],
  ["Daily energy","I feel energetic throughout the day and can carry out my daily activities without unusual fatigue."],
  ["Sleep","I sleep well at night and usually wake up feeling refreshed."],
  ["Physical comfort","I feel physically comfortable and am generally free from persistent pain or discomfort."],
  ["Morning motivation","I wake up feeling refreshed and motivated to begin my day."],
  ["Joy & contentment","I experience joy, contentment, and positive emotions in my daily life."],
  ["Stress resilience","I can manage stress, handle upsetting situations, and recover from unpleasant experiences."],
  ["Calm mind","My mind is generally calm and balanced, and I can respond thoughtfully rather than react impulsively."],
  ["Love & connection","I feel loved, connected, and supported in my relationships with family and friends."]
 ],
 BANDS:[
  {title:"Your Wellness Needs Attention",
   means:"Your score suggests that there may be several areas of your well-being that deserve more attention. Your daily energy, sleep, physical comfort, lifestyle habits, or emotional well-being may benefit from a closer look.",
   todo:"Start by identifying the areas where you scored lowest. Focus on small, achievable changes in your daily routine, including balanced nutrition, appropriate physical activity, better sleep habits, and stress management. If you are experiencing persistent symptoms or health concerns, consult a qualified healthcare professional.",
   help:"The Divines Wellness Program offers a structured, personalized 3-month wellness journey that brings together doctor consultation, nutrition guidance, therapeutic yoga, and mind coaching. Our team can help you understand your individual needs and work towards sustainable lifestyle improvements.",
   step:"Take the first step towards better well-being with the right guidance and consistent support. Your wellness journey begins with understanding your needs."},
  {title:"Your Wellness Journey Is in Progress",
   means:"Your score suggests that there is room to improve certain aspects of your daily well-being. You may already have some healthy habits, but maintaining consistency across sleep, nutrition, physical activity, energy, and emotional balance can sometimes be challenging.",
   todo:"Review your lowest-scoring areas and choose two or three realistic habits to work on first. Build a routine that fits your lifestyle, practise suitable physical activity, pay attention to your sleep and nutrition, and make time for relaxation and emotional well-being.",
   help:"Our personalized 3-month program is designed to support you through doctor consultation, nutrition guidance, therapeutic yoga, and mind coaching. With regular guidance and follow-ups, you can work towards building healthier routines and making sustainable lifestyle changes.",
   step:"You do not need to change everything overnight. Start with the right plan, stay consistent, and give yourself the opportunity to progress."},
  {title:"You Have a Foundation to Build On",
   means:"Your score suggests that you report positive well-being in some areas, while other aspects may need more attention. This is an opportunity to strengthen your existing habits, identify specific gaps, and work towards a more balanced lifestyle.",
   todo:"Look beyond your total score and review each response individually. Identify the areas where you could improve consistency, whether related to sleep, energy, physical comfort, nutrition, stress management, or emotional well-being. Set realistic goals and track your progress over time.",
   help:"The Divines Wellness Program can help you develop a more personalized approach to well-being through doctor consultation, nutrition guidance, therapeutic yoga, and mind coaching. Our team supports you in refining your habits, addressing individual concerns, and working towards long-term lifestyle improvements.",
   step:"Build on what you are already doing well. With personalized guidance and consistent effort, you can continue strengthening your wellness journey."},
  {title:"You Are on a Positive Wellness Journey",
   means:"Congratulations on taking the time to assess your well-being. Your score suggests that you generally experience positive well-being across the areas covered in this assessment. Maintaining your current habits and continuing to pay attention to your physical, mental, and emotional well-being can help you sustain your progress.",
   todo:"Continue following sustainable daily routines, including balanced nutrition, appropriate physical activity, restorative sleep, stress management, and meaningful social connections. Reassess your well-being periodically and seek professional advice when needed, even if you generally feel well.",
   help:"The Divines Wellness Program offers an opportunity to deepen your wellness practices through personalized nutrition guidance, therapeutic yoga, mind coaching, and doctor consultation. Our team can help you maintain consistency, work on specific goals, and develop a sustainable approach to long-term well-being.",
   step:"Keep investing in your well-being. The goal is not simply to achieve a high score, but to maintain healthy habits and continue caring for yourself over time."}
 ]
},
hi:{
 overline:"वेलनेस सेल्फ-असेसमेंट · डिवाइन्स वेलनेस प्रोग्राम",
 h1:"अपना हेल्थ स्कोर जानें",
 facts:"10 कथन · 2 मिनट · आपके लिए व्यक्तिगत परिणाम",
 caption:"हर जवाब के साथ बढ़ता है",
 introBody:"10 कथनों को 0 से 10 के बीच अंक दें — इस आधार पर कि हर कथन आपके वर्तमान स्वास्थ्य से कितना मेल खाता है। आपको 100 में से आपका वेलनेस स्कोर मिलेगा।",
 rateH:"अंक कैसे दें",
 rate0:"पूरी तरह असहमत · मुझ पर बिल्कुल लागू नहीं",
 rate10:"पूरी तरह सहमत · मुझ पर पूरी तरह लागू",
 start:"अपना हेल्थ स्कोर देखें →",
 disclaimerShort:"यह एक वेलनेस सेल्फ-असेसमेंट है, मेडिकल डायग्नोसिस नहीं।",
 demo:"प्रोटोटाइप: नमूना जवाब भरें",
 goBack:"वापस जाएँ",
 stmtOf:(i: number)=>`कथन ${i} / 10`,
 guideQ:"आगे बढ़ने के लिए 0 से 10 में से एक नंबर चुनें।",
 review:"अपने जवाब देखें",
 ready:"खिलने के लिए तैयार",
 allAnswered:"सभी 10 जवाब पूरे",
 where:"आपका परिणाम कहाँ भेजें?",
 required:"* वाले फ़ील्ड भरना ज़रूरी है।",
 nameL:"पूरा नाम *", nameP:"आपका नाम",
 emailL:"ईमेल पता *", emailP:"जैसे name@example.com",
 waL:"व्हाट्सऐप नंबर", optional:"(वैकल्पिक)", waP:"10 अंकों का मोबाइल नंबर",
 waHint:"अगर आप चाहते हैं कि हम व्हाट्सऐप पर संपर्क करें, तभी नंबर डालें।",
 consent:"मेरा परिणाम मुझे ईमेल करें। अगर मैं व्हाट्सऐप नंबर देता/देती हूँ, तो The Divines Health मुझे वहाँ भी मैसेज कर सकता है।",
 reveal:"मेरा स्कोर देखें",
 eName:"कृपया अपना पूरा नाम लिखें।",
 eEmailEmpty:"कृपया अपना ईमेल पता लिखें ताकि हम आपका परिणाम भेज सकें।",
 eEmailBad:"कृपया अपना ईमेल पता जाँचें, जैसे name@example.com।",
 eWa:"कृपया 10 अंकों का मोबाइल नंबर लिखें, या इसे खाली छोड़ दें।",
 eConsent:"कृपया बॉक्स पर टिक करें ताकि हम आपका परिणाम ईमेल कर सकें।",
 yourScore:(n: string)=>n?`${n}, आपका वेलनेस स्कोर`:"आपका वेलनेस स्कोर",
 scoreLbl:(l: string)=>`स्कोर ${l}`,
 areas:"आपके 10 क्षेत्र", startHere:"यहाँ से शुरू करें",
 todoH:"अब आपको क्या करना चाहिए?",
 helpH:"डिवाइन्स वेलनेस प्रोग्राम कैसे मदद कर सकता है?",
 services:["डॉक्टर परामर्श","पोषण मार्गदर्शन","थेरेप्यूटिक योग","माइंड कोचिंग"],
 nextStep:"आपका अगला कदम",
 book:"अपना परामर्श बुक करें", wa:"व्हाट्सऐप पर प्रोग्राम के बारे में पूछें", retake:"असेसमेंट दोबारा करें",
 gateH:"मैसेज करने से पहले", gateP:"ज़्यादातर सवालों के जवाब इन दो कदमों में मिल जाते हैं:",
 gate1T:"1:1 परामर्श बुक करें", gate1S:"हमारे विशेषज्ञ के साथ 30 मिनट की निजी कॉल",
 gate2T:"प्रोग्राम की पूरी जानकारी देखें", gate2S:"3 महीने की यात्रा और उसके स्तंभ, हमारे होम पेज पर",
 gateWaL:"निजी तौर पर बात करना चाहते हैं?", gateWa:"हमें व्हाट्सऐप पर मैसेज करें",
 sent:(e: string)=>`आपका परिणाम ${e} पर भेज दिया गया है`,
 sending:"आपका परिणाम भेजा जा रहा है…",
 saved:"आपका परिणाम सेव हो गया है। हमारी टीम जल्द ही इसे आपके साथ साझा करेगी।",
 sendErr:"आपका परिणाम अभी सेव नहीं हो सका। कृपया इस पेज का स्क्रीनशॉट लें या हमें व्हाट्सऐप करें।",
 disclaimer:"यह स्कोर आपके वर्तमान स्वास्थ्य के बारे में आपके अपने जवाबों पर आधारित है। यह मेडिकल डायग्नोसिस नहीं है।",
 plantAria:(n: number, b: number)=>`पौधा: 10 में से ${n} पत्तियाँ${b?`, ${b} फूल`:""}`,
 QS:[
  ["पाचन","मेरा पेट सुबह आराम से और नियमित रूप से साफ़ होता है, बिना ज़्यादा ज़ोर लगाए।"],
  ["स्वस्थ वज़न","मेरा वज़न मेरे स्वास्थ्य, शरीर की बनावट और मेरी ज़रूरतों के हिसाब से उचित है।"],
  ["दिनभर की ऊर्जा","मैं पूरे दिन ऊर्जावान महसूस करता/करती हूँ और बिना असामान्य थकान के अपने रोज़ के काम कर पाता/पाती हूँ।"],
  ["नींद","मुझे रात में अच्छी नींद आती है और मैं आमतौर पर तरोताज़ा महसूस करते हुए उठता/उठती हूँ।"],
  ["शारीरिक आराम","मैं शारीरिक रूप से आराम महसूस करता/करती हूँ और आमतौर पर किसी लगातार दर्द या तकलीफ़ से मुक्त हूँ।"],
  ["सुबह का उत्साह","मैं सुबह तरोताज़ा उठता/उठती हूँ और अपना दिन शुरू करने के लिए उत्साहित महसूस करता/करती हूँ।"],
  ["खुशी और संतोष","मैं अपने रोज़ के जीवन में खुशी, संतोष और सकारात्मक भावनाएँ महसूस करता/करती हूँ।"],
  ["तनाव से उबरना","मैं तनाव को संभाल सकता/सकती हूँ, परेशान करने वाली स्थितियों का सामना कर सकता/सकती हूँ और अप्रिय अनुभवों से उबर सकता/सकती हूँ।"],
  ["शांत मन","मेरा मन आमतौर पर शांत और संतुलित रहता है, और मैं बिना सोचे प्रतिक्रिया देने के बजाय सोच-समझकर जवाब दे पाता/पाती हूँ।"],
  ["प्यार और जुड़ाव","मैं अपने परिवार और दोस्तों के साथ रिश्तों में प्यार, जुड़ाव और सहारा महसूस करता/करती हूँ।"]
 ],
 BANDS:[
  {title:"आपके स्वास्थ्य पर ध्यान देने की ज़रूरत है",
   means:"आपका स्कोर बताता है कि आपके स्वास्थ्य के कई पहलुओं पर ज़्यादा ध्यान देने की ज़रूरत हो सकती है। आपकी रोज़ की ऊर्जा, नींद, शारीरिक आराम, जीवनशैली की आदतों या भावनात्मक स्वास्थ्य पर ध्यान से नज़र डालना फ़ायदेमंद हो सकता है।",
   todo:"सबसे पहले उन क्षेत्रों को पहचानें जिनमें आपका स्कोर सबसे कम है। अपनी दिनचर्या में छोटे और आसानी से किए जा सकने वाले बदलावों पर ध्यान दें — जैसे संतुलित आहार, उचित शारीरिक गतिविधि, बेहतर नींद की आदतें और तनाव प्रबंधन। अगर आपको लगातार कोई लक्षण या स्वास्थ्य संबंधी चिंता है, तो किसी योग्य स्वास्थ्य विशेषज्ञ से सलाह लें।",
   help:"डिवाइन्स वेलनेस प्रोग्राम एक व्यवस्थित, व्यक्तिगत 3 महीने की वेलनेस यात्रा है, जिसमें डॉक्टर परामर्श, पोषण मार्गदर्शन, थेरेप्यूटिक योग और माइंड कोचिंग शामिल हैं। हमारी टीम आपकी व्यक्तिगत ज़रूरतों को समझने और जीवनशैली में स्थायी सुधार की दिशा में काम करने में आपकी मदद कर सकती है।",
   step:"सही मार्गदर्शन और लगातार सहयोग के साथ बेहतर स्वास्थ्य की ओर पहला कदम उठाएँ। आपकी वेलनेस यात्रा अपनी ज़रूरतों को समझने से शुरू होती है।"},
  {title:"आपकी वेलनेस यात्रा जारी है",
   means:"आपका स्कोर बताता है कि आपके रोज़ के स्वास्थ्य के कुछ पहलुओं में सुधार की गुंजाइश है। हो सकता है कि आपकी कुछ अच्छी आदतें पहले से हों, लेकिन नींद, पोषण, शारीरिक गतिविधि, ऊर्जा और भावनात्मक संतुलन में नियमितता बनाए रखना कभी-कभी मुश्किल हो सकता है।",
   todo:"अपने सबसे कम स्कोर वाले क्षेत्रों को देखें और शुरुआत के लिए दो या तीन व्यावहारिक आदतें चुनें। अपनी जीवनशैली के अनुसार दिनचर्या बनाएँ, उचित शारीरिक गतिविधि करें, अपनी नींद और पोषण पर ध्यान दें, और आराम व भावनात्मक स्वास्थ्य के लिए समय निकालें।",
   help:"हमारा व्यक्तिगत 3 महीने का प्रोग्राम डॉक्टर परामर्श, पोषण मार्गदर्शन, थेरेप्यूटिक योग और माइंड कोचिंग के ज़रिए आपका साथ देने के लिए बनाया गया है। नियमित मार्गदर्शन और फ़ॉलो-अप के साथ, आप स्वस्थ दिनचर्या बनाने और जीवनशैली में स्थायी बदलाव लाने की दिशा में काम कर सकते हैं।",
   step:"आपको रातों-रात सब कुछ बदलने की ज़रूरत नहीं है। सही योजना से शुरुआत करें, नियमित रहें, और खुद को आगे बढ़ने का मौका दें।"},
  {title:"आपके पास आगे बढ़ने के लिए एक मज़बूत नींव है",
   means:"आपका स्कोर बताता है कि कुछ क्षेत्रों में आपका स्वास्थ्य अच्छा है, जबकि कुछ अन्य पहलुओं पर ज़्यादा ध्यान देने की ज़रूरत हो सकती है। यह आपकी मौजूदा आदतों को मज़बूत करने, खास कमियों को पहचानने और ज़्यादा संतुलित जीवनशैली की ओर बढ़ने का अवसर है।",
   todo:"सिर्फ़ कुल स्कोर ही नहीं, अपने हर जवाब को अलग से देखें। उन क्षेत्रों को पहचानें जहाँ आप नियमितता बढ़ा सकते हैं — चाहे वह नींद, ऊर्जा, शारीरिक आराम, पोषण, तनाव प्रबंधन या भावनात्मक स्वास्थ्य से जुड़ा हो। व्यावहारिक लक्ष्य तय करें और समय के साथ अपनी प्रगति पर नज़र रखें।",
   help:"डिवाइन्स वेलनेस प्रोग्राम डॉक्टर परामर्श, पोषण मार्गदर्शन, थेरेप्यूटिक योग और माइंड कोचिंग के ज़रिए स्वास्थ्य के प्रति ज़्यादा व्यक्तिगत दृष्टिकोण विकसित करने में आपकी मदद कर सकता है। हमारी टीम आपकी आदतों को बेहतर बनाने, आपकी व्यक्तिगत चिंताओं पर ध्यान देने और लंबे समय तक जीवनशैली में सुधार की दिशा में काम करने में आपका साथ देती है।",
   step:"जो आप पहले से अच्छा कर रहे हैं, उसी को आगे बढ़ाएँ। व्यक्तिगत मार्गदर्शन और लगातार प्रयास से आप अपनी वेलनेस यात्रा को और मज़बूत बना सकते हैं।"},
  {title:"आप एक सकारात्मक वेलनेस यात्रा पर हैं",
   means:"अपने स्वास्थ्य का आकलन करने के लिए समय निकालने पर बधाई। आपका स्कोर बताता है कि इस असेसमेंट में शामिल क्षेत्रों में आप आमतौर पर अच्छा स्वास्थ्य महसूस करते हैं। अपनी मौजूदा आदतों को बनाए रखना और अपने शारीरिक, मानसिक और भावनात्मक स्वास्थ्य पर ध्यान देते रहना आपकी प्रगति को बनाए रखने में मदद कर सकता है।",
   todo:"संतुलित आहार, उचित शारीरिक गतिविधि, आरामदायक नींद, तनाव प्रबंधन और सार्थक सामाजिक रिश्तों सहित स्थायी दिनचर्या का पालन करते रहें। समय-समय पर अपने स्वास्थ्य का दोबारा आकलन करें और ज़रूरत पड़ने पर विशेषज्ञ की सलाह लें, भले ही आप आमतौर पर स्वस्थ महसूस करते हों।",
   help:"डिवाइन्स वेलनेस प्रोग्राम व्यक्तिगत पोषण मार्गदर्शन, थेरेप्यूटिक योग, माइंड कोचिंग और डॉक्टर परामर्श के ज़रिए आपकी वेलनेस आदतों को और गहरा करने का अवसर देता है। हमारी टीम नियमितता बनाए रखने, खास लक्ष्यों पर काम करने और लंबे समय तक स्वस्थ रहने का स्थायी तरीका विकसित करने में आपकी मदद कर सकती है।",
   step:"अपने स्वास्थ्य में निवेश करते रहें। लक्ष्य सिर्फ़ ऊँचा स्कोर पाना नहीं है, बल्कि स्वस्थ आदतों को बनाए रखना और समय के साथ अपना ख्याल रखते रहना है।"}
 ]
}};

export type Strings = (typeof I18N)["en"];

export const BAND_META = [
  { max: 25, blooms: 1, label: "0–25" },
  { max: 50, blooms: 2, label: "26–50" },
  { max: 75, blooms: 3, label: "51–75" },
  { max: 100, blooms: 4, label: "76–100" },
];
export const bandIndex = (score: number) => {
  const i = BAND_META.findIndex((b) => score <= b.max);
  return i === -1 ? BAND_META.length - 1 : i;
};

/** Plant illustration (Figma "Health Score / Plant"): n leaves (0–10), newest leaf animates, blooms 0–4. */
export function plantSvg(n: number, newest = -1, blooms = 0, aria = ""): string {
  const leaf = (x: number, y: number, d: number, s: number) =>
    `M${x} ${y} C${x + d * s * 0.55} ${y - s * 0.05} ${x + d * s * 1.05} ${y - s * 0.45} ${x + d * s * 1.1} ${y - s * 0.8} C${x + d * s * 0.6} ${y - s * 0.78} ${x + d * s * 0.12} ${y - s * 0.45} ${x} ${y}Z`;
  const base = 168, step = 13, topY = n ? base - 8 - (n - 1) * step - 14 : base - 14;
  let L = "";
  for (let k = 0; k < n; k++) {
    const y = base - 8 - k * step, d = k % 2 ? 1 : -1, s = 36 - k * 1.4;
    L += `<path class="${k === newest ? "grow" : ""}" style="transform-origin:160px ${y}px" d="${leaf(160, y, d, s)}" fill="${k % 3 === 1 ? "#2D4A3E" : "#8FAE88"}"/>`;
  }
  const tip = (k: number) => { const y = base - 8 - k * step, d = k % 2 ? 1 : -1, sz = 36 - k * 1.4; return [160 + d * sz * 1.1, y - sz * 0.8 - 4]; };
  const B = [[160, topY - 10], tip(8), tip(7), tip(4)].slice(0, blooms).map((p, j) =>
    `<g class="bloom" style="animation-delay:${0.3 + j * 0.25}s">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="${p[0]}" cy="${p[1] - 8}" rx="6" ry="9" fill="#D9822B" transform="rotate(${a} ${p[0]} ${p[1]})"/>`).join("")}<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#F2C45A"/></g>`).join("");
  const sprout = n === 0
    ? `<path class="grow" style="transform-origin:160px 168px" d="${leaf(160, 166, -1, 14)}" fill="#8FAE88"/><path class="grow" style="transform-origin:160px 168px" d="${leaf(160, 166, 1, 14)}" fill="#8FAE88"/>`
    : "";
  return `<svg viewBox="40 0 240 214" preserveAspectRatio="xMidYMax meet" role="img" aria-label="${aria}"><ellipse cx="160" cy="208" rx="70" ry="5" fill="#A0845A" fill-opacity=".3"/><path d="M160 172 Q${n > 4 ? 163 : 160} ${(172 + topY) / 2} 160 ${topY}" stroke="#2D4A3E" stroke-width="4" fill="none" stroke-linecap="round"/>${sprout}${L}${B}<path d="M130 178 h60 l-7 30 h-46z" fill="#A0845A"/><rect x="124" y="170" width="72" height="11" rx="3" fill="#7A6A55"/></svg>`;
}
