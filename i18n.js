/* =========================================================
   Translations + language switching.
   In HTML:  data-i18n="key"              -> sets textContent
             data-i18n-attr="placeholder:key, aria-label:key"
             data-lang-block="ar|en"      -> whole block shown only in that language
   ========================================================= */
window.DK = window.DK || {};

DK.strings = {
  ar: {
    callCenter: "خدمة العملاء",
    langGroup: "اللغة",
    heroTitleA: "اللي اتكسر ",
    heroTitleB: "يتصلح",
    heroSub: "سيب بياناتك، وفريقنا يصلح الزجاج عندك في البيت أو الشغل.",

    step1: "عربيتك", step2: "الخدمة", step3: "بياناتك",
    step1Title: "قولنا عن عربيتك", step2Title: "محتاج إيه؟", step3Title: "بياناتك ومعاد الزيارة",
    stepOf: "خطوة {a} من {b}",
    avgTime: "بياخد في المتوسط دقيقتين",
    cardTitle: "اطلب فريقنا لحد عندك", cardSub: "هنكلمك عشان نحدد معاك معاد ومكان الخدمة.",

    brand: "الماركة", model: "الموديل", year: "سنة الصنع",
    pickBrand: "اختار الماركة", pickModel: "اختار الموديل", pickBrandFirst: "اختار الماركة الأول", pickYear: "اختار السنة",
    brandSearchPh: "دوّر على الماركة (عربي أو English)", popularBrands: "ماركات مشهورة", allBrands: "كل الماركات",
    noBrand: "مش لاقيين ماركة اسمها \"{q}\"", useTyped: "استخدم \"{q}\"", close: "إغلاق",
    modelSearchPh: "دوّر على الموديل", noModel: "مش لاقيين موديل اسمه \"{q}\"",
    otherModel: "موديل تاني", modelTypePh: "اكتب موديل العربية", modelOther: "اكتب الموديل", modelOtherPh: "مثال: Corolla Cross",
    service: "نوع الخدمة",
    repair: "تصليح", replace: "تغيير",
    unsure: "مش عارف", unsureDesc: "فريقنا هيساعدك تحدد بعد ما يشوف الزجاج",
    repairDesc: "للنقر والشروخ الصغيرة في الزجاج",
    replaceDesc: "للشرخ الكبير أو الزجاج المكسور بالكامل",
    city: "المدينة", pickCity: "اختار المدينة",
    area: "المنطقة", pickArea: "اختار المنطقة", pickCityFirst: "اختار المدينة الأول",
    serviceArea: "الخدمة متاحة حالياً في القاهرة بس.",
    name: "الاسم", namePh: "اسمك",
    phone: "رقم الموبايل", phoneErr: "اكتب رقم موبايل مصري صحيح من 11 رقم",
    day: "يوم الزيارة", time: "وقت الزيارة", tomorrow: "بكره", citySoon: "قريباً مدن تانية", pickDay: "اختار اليوم", otherDay: "يوم تاني", pickTime: "اختار الوقت", optional: "(اختياري)",

    next: "التالي", back: "رجوع", submit: "ابعت الطلب", sending: "بيتبعت...",
    sendError: "حصلت مشكلة في الإرسال. جرب تاني أو كلمنا على {hotline}.",
    privacyNote: "بياناتك في أمان ومش هنشاركها مع حد",

    doneTitle: "طلبك وصل!",
    doneBody: "شكراً يا {name}. حد من فريقنا هيكلمك قريب على {phone} عشان يأكد معاك المعاد.",
    sumCar: "العربية", sumService: "الخدمة", sumCity: "المكان", sumWhen: "معاد الزيارة",
    refLabel: "رقم الطلب", urgent: "مستعجل؟ كلمنا", newReq: "طلب جديد",

    rights: "كل الحقوق محفوظة.", footerBrand: "دكتور خالد أوتوجلاس",
    legalNav: "روابط قانونية",
    terms: "شروط الاستخدام", privacy: "سياسة الخصوصية",
    backHome: "الرجوع للرئيسية",

    navLabel: "القائمة الرئيسية", menu: "القائمة",
    navHome: "اطلب الخدمة", navLocations: "فروعنا", navFaq: "الأسئلة الشائعة", navContact: "تواصل معنا",
    bookNow: "احجز دلوقتي",

    locTitle: "فروعنا",
    locSub: "زورنا في أقرب فرع ليك، أو احجز من الموقع وإحنا نكلمك نحدد المكان والمعاد.",
    directions: "الاتجاهات", callBranch: "اتصل بالفرع",
    allCities: "كل المدن", allAreas: "كل المناطق",
    branchCount: "{n} فروع", branchCountOne: "فرع واحد", noBranches: "مفيش فروع في المنطقة دي لسه. احجز من الموقع وإحنا نكلمك.",
    resetFilter: "عرض كل الفروع",

    faqTitle: "الأسئلة الشائعة",
    faqSub: "كل اللي محتاج تعرفه عن تصليح وتغيير زجاج العربيات.",
    faqAll: "كل الأسئلة",
    faqMore: "عندك سؤال تاني؟", faqMoreSub: "فريقنا يرد عليك على طول.",

    contactTitle: "تواصل معنا",
    contactSub: "إحنا هنا عشان نساعدك. اختار الطريقة اللي تريحك.",
    contactCall: "اتصل بخدمة العملاء", contactCallSub: "أسرع طريقة للحجز أو الاستفسار",
    contactWa: "واتساب", contactWaSub: "ابعتلنا صورة الزجاج وهنرد عليك", contactWaBtn: "كلمنا على واتساب",
    callUs: "اتصل بينا",
    cfTitle: "ابعتلنا رسالة", cfSub: "اكتب استفسارك وهنرد عليك في أقرب وقت.",
    cfEmail: "الإيميل (اختياري)", cfEmailErr: "اكتب إيميل صحيح",
    cfNameErr: "اكتب اسمك", cfMessage: "رسالتك", cfMessagePh: "اكتب استفسارك هنا...",
    cfMessageErr: "اكتب رسالتك (5 حروف على الأقل)", cfSend: "ابعت الرسالة",
    cfDoneTitle: "رسالتك وصلت!", cfDoneBody: "شكراً يا {name}. فريقنا هيرد عليك قريب.", cfAgain: "ابعت رسالة تانية",
    contactEmail: "الإيميل", contactEmailSub: "للشركات والاستفسارات العامة",
    contactHours: "مواعيد العمل", contactHoursVal: "من 10 صباحاً لـ 11 مساءً",
    ctaTitle: "الزجاج اتكسر؟ إحنا نيجي لحد عندك.", ctaSub: "سيب بياناتك، وفريقنا هييجي لحد البيت أو الشغل ويصلح الزجاج في مكانه.", ctaBtn: "اطلب فريقنا لحد عندك",
    followUs: "تابعنا"
  },

  en: {
    callCenter: "Call center",
    langGroup: "Language",
    heroTitleA: "What breaks, ",
    heroTitleB: "gets fixed.",
    heroSub: "Leave your details and our team fixes the glass at your home or office.",

    step1: "Your car", step2: "Service", step3: "Your details",
    step1Title: "Tell us about your car", step2Title: "What do you need?", step3Title: "Your details and visit time",
    stepOf: "Step {a} of {b}",
    avgTime: "Takes about 2 minutes",
    cardTitle: "Request our team to your place", cardSub: "We'll call you to set the delivery time and location.",

    brand: "Brand", model: "Model", year: "Year",
    pickBrand: "Select brand", pickModel: "Select model", pickBrandFirst: "Select a brand first", pickYear: "Select year",
    brandSearchPh: "Search brand (English or عربي)", popularBrands: "Popular brands", allBrands: "All brands",
    noBrand: "No brand matches \"{q}\"", useTyped: "Use \"{q}\"", close: "Close",
    modelSearchPh: "Search model", noModel: "No model matches \"{q}\"",
    otherModel: "Other model", modelTypePh: "Type your car model", modelOther: "Type your model", modelOtherPh: "e.g. Corolla Cross",
    service: "Service type",
    repair: "Repair", replace: "Replace",
    unsure: "I'm not sure", unsureDesc: "Our team will help you decide after checking the glass",
    repairDesc: "For chips and small cracks",
    replaceDesc: "For long cracks or shattered glass",
    city: "City", pickCity: "Select city",
    area: "Area", pickArea: "Select area", pickCityFirst: "Select a city first",
    serviceArea: "We currently serve Cairo only.",
    name: "Name", namePh: "Your name",
    phone: "Mobile number", phoneErr: "Enter a valid 11 digit Egyptian mobile number",
    day: "Visit day", time: "Visit time", tomorrow: "Tomorrow", citySoon: "More cities soon", pickDay: "Select day", otherDay: "Another day", pickTime: "Select time", optional: "(optional)",

    next: "Next", back: "Back", submit: "Send request", sending: "Sending...",
    sendError: "Something went wrong. Please try again or call us on {hotline}.",
    privacyNote: "Your details stay private. No spam, ever.",

    doneTitle: "Request received!",
    doneBody: "Thanks, {name}. One of our team will call you shortly on {phone} to confirm your appointment.",
    sumCar: "Car", sumService: "Service", sumCity: "Location", sumWhen: "Visit time",
    refLabel: "Request number", urgent: "In a hurry? Call", newReq: "New request",

    rights: "All rights reserved.", footerBrand: "DR. Khaled Autoglass",
    legalNav: "Legal",
    terms: "Terms of use", privacy: "Privacy policy",
    backHome: "Back to home",

    navLabel: "Main menu", menu: "Menu",
    navHome: "Request service", navLocations: "Locations", navFaq: "FAQ", navContact: "Contact us",
    bookNow: "Book now",

    locTitle: "Our locations",
    locSub: "Visit the branch nearest to you, or book online and we'll call to arrange the place and time.",
    directions: "Directions", callBranch: "Call branch",
    allCities: "All cities", allAreas: "All areas",
    branchCount: "{n} branches", branchCountOne: "1 branch", noBranches: "No branches in this area yet. Book online and we'll call you.",
    resetFilter: "Show all branches",

    faqTitle: "Frequently asked questions",
    faqSub: "Everything you need to know about car glass repair and replacement.",
    faqAll: "See all questions",
    faqMore: "Still have a question?", faqMoreSub: "Our team will get back to you right away.",

    contactTitle: "Contact us",
    contactSub: "We're here to help. Pick whatever works best for you.",
    contactCall: "Call center", contactCallSub: "The fastest way to book or ask",
    contactWa: "WhatsApp", contactWaSub: "Send us a photo of the glass and we'll reply", contactWaBtn: "Chat on WhatsApp",
    callUs: "Call us",
    cfTitle: "Send us a message", cfSub: "Write your question and we'll get back to you soon.",
    cfEmail: "Email (optional)", cfEmailErr: "Enter a valid email",
    cfNameErr: "Enter your name", cfMessage: "Your message", cfMessagePh: "Write your question here...",
    cfMessageErr: "Write your message (at least 5 characters)", cfSend: "Send message",
    cfDoneTitle: "Message sent!", cfDoneBody: "Thanks, {name}. Our team will get back to you soon.", cfAgain: "Send another message",
    contactEmail: "Email", contactEmailSub: "For companies and general questions",
    contactHours: "Working hours", contactHoursVal: "10 AM to 11 PM",
    ctaTitle: "Glass broken? We’ll come to you.", ctaSub: "Leave your details and our team comes to your home or office and fixes the glass on the spot.", ctaBtn: "Request our team",
    followUs: "Follow us"
  }
};

DK.i18n = (function () {
  const STORAGE_KEY = "dk-lang";
  let lang = pickInitialLang();
  const listeners = [];

  function pickInitialLang() {
    const fromUrl = new URLSearchParams(location.search).get("lang");
    if (fromUrl === "ar" || fromUrl === "en") return fromUrl;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) { /* storage blocked: ignore */ }
    return DK.config.defaultLang;
  }

  /** Translate a key, replacing {placeholders} with values. */
  function t(key, vars) {
    let str = (DK.strings[lang] && DK.strings[lang][key]) || key;
    if (vars) Object.keys(vars).forEach((k) => { str = str.split("{" + k + "}").join(vars[k]); });
    return str;
  }

  /** Pick the ar/en label from a data item like { ar: "...", en: "..." } */
  function label(item) { return item ? item[lang] : ""; }

  function apply() {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    // Page title + description in the chosen language (set on <html data-title-en ...>)
    const ds = root.dataset, ar = lang === "ar";
    if (ds.titleEn) document.title = ar ? ds.titleAr : ds.titleEn;
    const desc = document.querySelector('meta[name="description"]');
    if (desc && ds.descEn) desc.setAttribute("content", ar ? ds.descAr : ds.descEn);

    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(",").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        el.setAttribute(attr, t(key));
      });
    });

    document.querySelectorAll("[data-lang-block]").forEach((el) => { el.hidden = el.dataset.langBlock !== lang; });

    document.querySelectorAll("[data-set-lang]").forEach((btn) => {
      btn.hidden = btn.dataset.setLang === lang; // show only the other language
    });

    listeners.forEach((fn) => fn(lang));
  }

  function set(next) {
    if (next === lang) return;
    lang = next;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
    apply();
  }

  return {
    t, label, apply, set,
    get lang() { return lang; },
    onChange(fn) { listeners.push(fn); }
  };
})();
