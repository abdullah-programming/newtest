import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      direction: "ltr",
      nav: {
        about: "About",
        skills: "Skills",
        portfolio: "Portfolio",
        certifications: "Certifications",
        contact: "Contact"
      },
      hero: {
        hello: "HELLO, I'M",
        name: "Muhammad Abdullah",
        student: "Student at UET Lahore",
        founder: "Founder of Purion & LivePure",
        developer: "FULL STACK DEVELOPER",
        description: "I build exceptional digital experiences that are fast, accessible, and visually stunning. Passionate about creating software that solves real-world problems.",
        view_work: "View Work",
        contact_me: "Contact Me"
      },
      about: {
        title: "About Me",
        description: "I am a 1st-semester B.Sc Applied Computing student at UET Lahore, balancing my academic journey with entrepreneurship. I manage three RO Filter brands: Purion, LivePure, and PentaPure.net. My expertise spans Business Marketing and Python Development.",
        stat_exp: "Business Experience",
        stat_brands: "Brands Managed",
        stat_python: "Python Expertise",
        stat_fullstack: "Full-Stack Dev"
      },
      skills: {
        title: "Technical Arsenal",
        python: "Python (GUI/Logic)",
        react: "React",
        typescript: "TypeScript",
        tailwind: "Tailwind CSS",
        wordpress: "WordPress",
        msaccess: "MS Access"
      },
      portfolio: {
        title: "Featured Projects",
        swipe: "Swipe to explore my work",
        view_details: "View Details",
        visit_website: "Visit Website",
        view_source: "View Source",
        lifelink_desc: "A Blood Bank Management System ensuring efficient donor and inventory tracking.",
        purion_desc: "E-commerce and Business management systems for RO Filter brands.",
        python_desc: "Inventory and Admission portals built with Python GUI frameworks."
      },
      certifications: {
        title: "Certifications & Achievements",
        view_cert: "View Certificate"
      },
      contact: {
        title: "Get in Touch",
        name: "Name",
        email: "Email",
        message: "Message",
        send: "Send Message",
        sending: "Sending...",
        sent: "Message Sent!",
        error: "Failed to send."
      },
      footer: {
        rights: "All rights reserved."
      }
    }
  },
  ur: {
    translation: {
      direction: "rtl",
      nav: {
        about: "کے بارے میں",
        skills: "مہارتیں",
        portfolio: "پورٹ فولیو",
        certifications: "سرٹیفکیٹس",
        contact: "رابطہ کریں"
      },
      hero: {
        hello: "السلام علیکم، میں ہوں",
        name: "محمد عبداللہ",
        student: "یو ای ٹی لاہور میں طالب علم",
        founder: "پیوریون اور لائیو پیور کا بانی",
        developer: "فل اسٹیک ڈویلپر",
        description: "میں غیر معمولی ڈیجیٹل تجربات بناتا ہوں جو تیز، قابل رسائی اور بصری طور پر شاندار ہوں۔ حقیقی دنیا کے مسائل حل کرنے والے سافٹ ویئر بنانے کا شوقین ہوں۔",
        view_work: "کام دیکھیں",
        contact_me: "رابطہ کریں"
      },
      about: {
        title: "میرے بارے میں",
        description: "میں یو ای ٹی لاہور میں بی ایس سی اپلائیڈ کمپیوٹنگ کا طالب علم ہوں۔ میں اپنی تعلیم کے ساتھ ساتھ تین آر او فلٹر برانڈز (پیوریون، لائیو پیور، اور پینٹا پیور ڈاٹ نیٹ) چلا رہا ہوں۔",
        stat_exp: "کاروباری تجربہ",
        stat_brands: "برانڈز",
        stat_python: "پائیتھون میں مہارت",
        stat_fullstack: "فل اسٹیک ڈویلپمنٹ"
      },
      skills: {
        title: "تکنیکی مہارتیں",
        python: "پائیتھون (GUI/Logic)",
        react: "ری ایکٹ",
        typescript: "ٹائپ اسکرپٹ",
        tailwind: "ٹیل ونڈ سی ایس ایس",
        wordpress: "ورڈپریس",
        msaccess: "ایم ایس ایکسس"
      },
      portfolio: {
        title: "نمایاں پروجیکٹس",
        swipe: "کام دیکھنے کے لیے سوائپ کریں",
        view_details: "تفصیلات دیکھیں",
        visit_website: "ویب سائٹ دیکھیں",
        view_source: "کوڈ دیکھیں",
        lifelink_desc: "بلڈ بینک مینجمنٹ سسٹم۔",
        purion_desc: "ای کامرس اور بزنس مینجمنٹ سسٹم۔",
        python_desc: "انوینٹری اور داخلہ پورٹلز۔"
      },
      certifications: {
        title: "سرٹیفکیٹس اور کامیابیاں",
        view_cert: "سرٹیفکیٹ دیکھیں"
      },
      contact: {
        title: "رابطہ کریں",
        name: "نام",
        email: "ای میل",
        message: "پیغام",
        send: "پیغام بھیجیں",
        sending: "بھیجا جا رہا ہے...",
        sent: "پیغام بھیج دیا گیا!",
        error: "بھیجنے میں ناکامی۔"
      },
      footer: {
        rights: "جملہ حقوق محفوظ ہیں۔"
      }
    }
  },
  ar: {
    translation: {
      direction: "rtl",
      nav: {
        about: "حول",
        skills: "المهارات",
        portfolio: "أعمالي",
        certifications: "الشهادات",
        contact: "اتصل"
      },
      hero: {
        hello: "مرحبًا، أنا",
        name: "محمد عبد الله",
        student: "طالب في جامعة الهندسة والتكنولوجيا لاهور",
        founder: "مؤسس Purion و LivePure",
        developer: "مطور Full-Stack",
        description: "أقوم ببناء تجارب رقمية استثنائية سريعة ويمكن الوصول إليها ومذهلة بصريًا. شغوف بإنشاء برمجيات تحل مشاكل العالم الحقيقي.",
        view_work: "عرض الأعمال",
        contact_me: "اتصل بي"
      },
      about: {
        title: "عني",
        description: "أنا طالب في السنة الأولى في الحوسبة التطبيقية في UET لاهور، وأوازن بين دراستي وإدارة ثلاث علامات تجارية لفلاتر المياه.",
        stat_exp: "خبرة في الأعمال",
        stat_brands: "العلامات التجارية",
        stat_python: "خبرة بايثون",
        stat_fullstack: "تطوير شامل"
      },
      skills: {
        title: "الترسانة التقنية",
        python: "بايثون (GUI/Logic)",
        react: "رياكت",
        typescript: "تايب سكريبت",
        tailwind: "تايلويند",
        wordpress: "ووردبريس",
        msaccess: "أكسس"
      },
      portfolio: {
        title: "مشاريع مميزة",
        swipe: "اسحب لاستكشاف أعمالي",
        view_details: "عرض التفاصيل",
        visit_website: "زيارة الموقع",
        view_source: "عرض المصدر",
        lifelink_desc: "نظام إدارة بنك الدم.",
        purion_desc: "أنظمة التجارة الإلكترونية وإدارة الأعمال.",
        python_desc: "بوابات الجرد والقبول."
      },
      certifications: {
        title: "الشهادات والإنجازات",
        view_cert: "عرض الشهادة"
      },
      contact: {
        title: "تواصل معي",
        name: "الاسم",
        email: "البريد الإلكتروني",
        message: "الرسالة",
        send: "إرسال الرسالة",
        sending: "جار الإرسال...",
        sent: "تم الإرسال!",
        error: "فشل الإرسال."
      },
      footer: {
        rights: "جميع الحقوق محفوظة."
      }
    }
  },
  hi: {
    translation: {
      direction: "ltr",
      nav: {
        about: "मेरे बारे में",
        skills: "कौशल",
        portfolio: "पोर्टफोलियो",
        certifications: "प्रमाणपत्र",
        contact: "संपर्क करें"
      },
      hero: {
        hello: "नमस्ते, मैं हूँ",
        name: "मुहम्मद अब्दुल्ला",
        student: "UET लाहौर में छात्र",
        founder: "Purion और LivePure के संस्थापक",
        developer: "फुल-स्टैक डेवलपर",
        description: "मैं असाधारण डिजिटल अनुभव बनाता हूं जो तेज़, सुलभ और दिखने में शानदार हैं। वास्तविक दुनिया की समस्याओं को हल करने वाले सॉफ़्टवेयर बनाने का जुनून है।",
        view_work: "काम देखें",
        contact_me: "मुझसे संपर्क करें"
      },
      about: {
        title: "मेरे बारे में",
        description: "मैं UET लाहौर में B.Sc एप्लाइड कंप्यूटिंग का छात्र हूं और अपनी पढ़ाई के साथ-साथ तीन RO फिल्टर ब्रांड चला रहा हूं।",
        stat_exp: "व्यापार अनुभव",
        stat_brands: "ब्रांड्स",
        stat_python: "पायथन विशेषज्ञता",
        stat_fullstack: "फुल-स्टैक देव"
      },
      skills: {
        title: "तकनीकी कौशल",
        python: "पायथन (GUI/Logic)",
        react: "रिएक्ट",
        typescript: "टाइपस्क्रिप्ट",
        tailwind: "टेलविंड सीएसएस",
        wordpress: "वर्डप्रेस",
        msaccess: "एमएस एक्सेस"
      },
      portfolio: {
        title: "प्रमुख परियोजनाएं",
        swipe: "मेरा काम देखने के लिए स्वाइप करें",
        view_details: "विवरण देखें",
        visit_website: "वेबसाइट पर जाएं",
        view_source: "स्रोत देखें",
        lifelink_desc: "ब्लड बैंक प्रबंधन प्रणाली।",
        purion_desc: "ई-कॉमर्स और व्यवसाय प्रबंधन प्रणाली।",
        python_desc: "इन्वेंटरी और प्रवेश पोर्टल।"
      },
      certifications: {
        title: "प्रमाणपत्र और उपलब्धियां",
        view_cert: "प्रमाणपत्र देखें"
      },
      contact: {
        title: "संपर्क करें",
        name: "नाम",
        email: "ईमेल",
        message: "संदेश",
        send: "संदेश भेजें",
        sending: "भेजा जा रहा है...",
        sent: "संदेश भेजा गया!",
        error: "भेजने में विफल।"
      },
      footer: {
        rights: "सर्वाधिकार सुरक्षित।"
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    fallbackLng: "en",
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
