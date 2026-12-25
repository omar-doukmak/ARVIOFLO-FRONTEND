"use strict";

// English is the text written in index.html. The header button switches between
// English and one local language: Arabic in Arabic-speaking countries, Turkish
// everywhere else. The site opens in English except in the countries below. A choice
// made with the button is remembered on this device.

// Countries where the site opens in Arabic.
const ARABIC_COUNTRIES = ["SA", "YE", "SY", "LB", "JO", "PS", "IQ", "EG", "OM"];
// Countries with an Arabic button where the site opens in English, unless the
// visitor's browser is set to Arabic.
const ARABIC_BUTTON_COUNTRIES = ["AE", "QA", "KW", "BH"];
// Countries where the site opens in Turkish. Devices in North Cyprus set to Istanbul
// time count as Turkey too.
const TURKISH_COUNTRIES = ["TR"];
// Prices only show to visitors on Cyprus time. Everyone else is asked to request a
// quote. Windows shares one zone between Cyprus, Greece and Romania, and browsers can
// report it as Bucharest or Athens, so those are listed too or Cyprus PCs lose the prices.
const PRICE_TIME_ZONES = ["Asia/Nicosia", "Asia/Famagusta", "Europe/Nicosia", "Europe/Bucharest", "Europe/Athens"];

(() => {
  const tr = {
    "meta.title": "Arvioflo — İşletmenizi tanıyan yapay zekâ asistanları",
    "meta.description": "Arvioflo, Gazimağusa, Kuzey Kıbrıs’ta web siteleri, yapay zekâ sohbet asistanları ve WhatsApp asistanları geliştiren bir stüdyodur. Asistanlarımız müşteri sorularını işletme belgelerinize dayanarak cevaplar.",

    "nav.label": "Ana menü",
    "nav.services": "Hizmetler",
    "nav.process": "Süreç",
    "nav.pricing": "Fiyatlar",
    "nav.contact": "İletişim",

    "hero.title": "Yapay zekâ<br>asistanınız<br><em>işinizi tanır.</em>",
    "hero.text": "SSS’lerinizi, ürün kılavuzlarınızı ve politikalarınızı müşterilerinizin kaynağından kontrol edebileceği cevaplara dönüştürün.",
    "hero.try": "Demoyu deneyin",
    "hero.pricing": "Fiyatları görün",

    "demo.label": "Müşteri destek cevabı için örnek demo",
    "demo.modes": "Örnek işletme",
    "mode.rental": "Araç Kiralama",
    "mode.hotel": "Otel",
    "mode.realestate": "Emlak",
    "demo.docs": "Örnek belgeler",
    "demo.badge": "Örnek demo",
    "demo.source": "Kaynak",
    "demo.closeExcerpt": "Alıntıyı kapat",
    "demo.questions": "Bir soru deneyin",
    "demo.reset": "Sıfırla",

    "process.title": "Nasıl çalışır",
    "process.1.title": "Belgelerinizi paylaşırsınız",
    "process.1.text": "Ürün özelliklerinizi, şirket bilgilerinizi, SSS’lerinizi ve destek belgelerinizi gönderin. PDF, Word, Excel veya düz metin kabul ediyoruz.",
    "process.2.title": "Asistanı biz kurarız",
    "process.2.text": "Belgelerinizi düzenler, asistanın nasıl cevap vereceğini ayarlar ve onu markanıza uyarlarız.",
    "process.3.title": "Sisteminize entegre ederiz",
    "process.3.text": "Küçük bir kod parçası, sohbet penceresini web sitenize ekler ve bilgi bankanıza bağlar.",
    "process.4.title": "Bakımını biz yaparız",
    "process.4.text": "Barındırma, izleme ve güncellemeleri biz üstleniriz. Bilgileriniz değiştiğinde bilgi bankasını güncelleriz.",

    "services.title": "Neler yapıyoruz",
    "services.text1": "Arvioflo, Gazimağusa, Kuzey Kıbrıs’ta küçük bir stüdyodur. Web siteleri, yapay zekâ sohbet asistanları ve WhatsApp asistanları geliştiriyoruz.",
    "services.text2": "Asistanlarımız cevapları kataloglarınızda, ürün kılavuzlarınızda ve SSS’lerinizde bulur. Türkçe, İngilizce, Arapça, Rusça ve diğer dillerde cevap verebilirler.",
    "svc.widget": "Web Sitesi Yapay Zekâ Asistanı",
    "svc.whatsapp": "WhatsApp Yapay Zekâ Asistanı",
    "svc.website": "Web Sitesi",
    "services.widget": "Sitenize bir sohbet penceresi ekleyin. Ziyaretçileriniz soru sorsun ve cevapları SSS’leriniz, ürün kılavuzlarınız ve politikalarınızla karşılaştırabilsin.",
    "services.whatsapp": "Müşterileriniz ürünlerinizi, çalışma saatlerinizi veya politikalarınızı WhatsApp’tan sorar ve işletme belgelerinize dayanan cevaplar alır.",
    "services.websitesTitle": "Web Siteleri",
    "services.websites": "Ne sunduğunuzu anlatan, çalışmalarınızı sergileyen ve size ulaşmayı kolaylaştıran mobil uyumlu web siteleri tasarlıyor ve geliştiriyoruz.",

    "pricing.title": "Fiyatlar",
    "pricing.note": "Tahmini fiyat görmek için hizmet seçin. Fiyatlar GBP (£) cinsindendir.",
    "pricing.services": "Proje hizmetleri",
    "pricing.widget.price": "Başlangıç: <strong>£200</strong> kurulum + <strong>£25</strong> / ay",
    "pricing.widget.text": "Mevcut sitenizde, işletme belgelerinize bağlı bir sohbet penceresi. Barındırma, yapay zekâ kullanımı ve güncellemeler dahildir.",
    "pricing.whatsapp.price": "Başlangıç: <strong>£350</strong> kurulum + <strong>£60</strong> / ay",
    "pricing.whatsapp.text": "Barındırma, yapay zekâ kullanımı ve bakım dahil bir WhatsApp numarası. Ayda 2.000 mesaja kadar dahildir.",
    "pricing.website.price": "Başlangıç: <strong>£350</strong> / site",
    "pricing.website.text": "En fazla beş sayfalık tasarım ve geliştirme. Alan adı ve barındırma ayrıca ücretlendirilir.",

    "plan.title": "Tahmini fiyatınız",
    "plan.clear": "Temizle",
    "plan.empty": "Başlamak için bir hizmet seçin.",
    "plan.setup": "Tek seferlik ücret",
    "plan.monthly": "Aylık ücret",
    "plan.note": "Kapsamı ve kesin fiyatı, çalışmaya başlamadan önce sizinle birlikte netleştiririz.",

    "contact.title": "Projenizi konuşalım",
    "contact.text": "Ne yaptırmak istediğinizi ve müşterilerinizin bunu nasıl kullanacağını anlatın. Kapsamı ve fiyatı sizinle birlikte konuşalım.",
    "contact.email": "E-posta",
    "contact.phone": "WhatsApp / Telefon",
    "contact.location": "Konum",
    "contact.place": "Gazimağusa, Kuzey Kıbrıs",

    "quote.request": "Teklif isteyin",
    "quote.close": "Teklif isteğini kapat",
    "quote.message": "Mesajınız",
    "quote.note": "İsteğinizi burada düzenleyin, ardından WhatsApp’tan veya e-posta uygulamanızdan gönderin.",
    "quote.copy": "Kopyala",

    "demo.online": "çevrimiçi",
    "demo.customerLang": "Müşterinin dili",
    "wa.float": "WhatsApp’tan bize yazın",

    "work.title": "Çalışmalarımız",
    "work.text": "Şimdiye kadar geliştirdiğimiz asistanlardan birkaçı.",
    "work.oubari.tag": "Web sitesi asistanı · Endüstriyel makine",
    "work.oubari.text": "Endüstriyel makine şirketi için bir sohbet asistanı. Makineler, teknik özellikler ve stok durumu hakkındaki soruları şirketin kendi ürün kataloğundan cevaplar.",
    "work.next.tag": "WhatsApp asistanı · Sizin işletmeniz",
    "work.next.title": "Sıradaki siz olabilirsiniz",
    "work.next.text": "Gazimağusa’daki ilk işletmelerimizle çalışmaya başlıyoruz. Müşterilerinizin en çok ne sorduğunu anlatın, size kendi bilgilerinizle hazırlanmış bir demo gösterelim.",
    "work.next.cta": "Ücretsiz demo isteyin"
  };

  const ar = {
    "meta.title": "Arvioflo — مساعدو ذكاء اصطناعي مدرَّبون على معلومات عملك",
    "meta.description": "Arvioflo استوديو في فاماغوستا، شمال قبرص، يصمم المواقع الإلكترونية ومساعدي الدردشة بالذكاء الاصطناعي ومساعدي واتساب الذين يجيبون عن أسئلة العملاء بالاعتماد على مستندات عملك.",

    "nav.label": "القائمة الرئيسية",
    "nav.services": "الخدمات",
    "nav.process": "كيف نعمل",
    "nav.pricing": "الأسعار",
    "nav.contact": "تواصل معنا",

    "hero.title": "مساعد ذكاء<br>اصطناعي<br><em>يعرف عملك.</em>",
    "hero.text": "حوّل الأسئلة الشائعة وأدلة المنتجات والسياسات لديك إلى إجابات يمكن لعملائك التحقق من مصدرها.",
    "hero.try": "جرّب إجابة نموذجية",
    "hero.pricing": "اطّلع على الأسعار",

    "demo.label": "عرض نموذجي لإجابة دعم العملاء",
    "demo.modes": "نشاط تجاري نموذجي",
    "mode.rental": "تأجير سيارات",
    "mode.hotel": "فندق",
    "mode.realestate": "عقارات",
    "demo.docs": "مستندات نموذجية",
    "demo.badge": "عرض نموذجي",
    "demo.source": "المصدر",
    "demo.closeExcerpt": "إغلاق المقتطف",
    "demo.questions": "جرّب سؤالًا",
    "demo.reset": "إعادة ضبط",
    "demo.online": "متصل الآن",
    "demo.customerLang": "لغة العميل",
    "wa.float": "تواصل معنا عبر واتساب",

    "process.title": "كيف نعمل",
    "process.1.title": "تشاركنا موادك",
    "process.1.text": "أرسل مواصفات منتجاتك ومعلومات شركتك والأسئلة الشائعة ومستندات الدعم. نقبل ملفات PDF وWord وجداول البيانات والنصوص العادية.",
    "process.2.title": "نبني المساعد",
    "process.2.text": "ننظّم مستنداتك، ونضبط طريقة رد المساعد، ونجعله متوافقًا مع هوية علامتك التجارية.",
    "process.3.title": "نربطه بموقعك",
    "process.3.text": "يضيف سطر برمجي بسيط نافذة الدردشة إلى موقعك ويربطها بقاعدة معلوماتك.",
    "process.4.title": "نتولى صيانته",
    "process.4.text": "نتولى الاستضافة والمتابعة والتحديثات. وعندما تتغير معلوماتك، نحدّث قاعدة المعلومات.",

    "services.title": "ماذا نقدّم",
    "services.text1": "Arvioflo استوديو صغير في فاماغوستا، شمال قبرص. نصمم المواقع الإلكترونية ومساعدي الدردشة بالذكاء الاصطناعي ومساعدي واتساب.",
    "services.text2": "يجد مساعدونا الإجابات في كتالوجاتك وأدلة منتجاتك والأسئلة الشائعة لديك، ويمكنهم الرد بالعربية والإنجليزية والتركية والروسية ولغات أخرى.",
    "svc.widget": "مساعد ذكاء اصطناعي للموقع",
    "svc.whatsapp": "مساعد ذكاء اصطناعي لواتساب",
    "svc.website": "موقع إلكتروني",
    "services.widget": "أضف نافذة دردشة إلى موقعك ليطرح الزوار أسئلتهم ويتحققوا من الإجابات بالرجوع إلى الأسئلة الشائعة وأدلة المنتجات والسياسات لديك.",
    "services.whatsapp": "يسأل عملاؤك عن المنتجات أو ساعات العمل أو السياسات عبر واتساب، ويحصلون على إجابات مأخوذة من مستندات عملك.",
    "services.websitesTitle": "المواقع الإلكترونية",
    "services.websites": "نصمم ونطوّر مواقع متوافقة مع الجوال تشرح ما تقدمه، وتعرض أعمالك، وتسهّل التواصل معك.",

    "work.title": "أعمالنا",
    "work.text": "بعض المساعدين الذين بنيناهم حتى الآن.",
    "work.oubari.tag": "مساعد موقع · آلات صناعية",
    "work.oubari.text": "مساعد دردشة لشركة آلات صناعية. يجيب عن الأسئلة المتعلقة بالآلات والمواصفات والتوفر من كتالوج منتجات الشركة نفسها.",
    "work.next.tag": "مساعد واتساب · عملك أنت",
    "work.next.title": "قد تكون أنت التالي",
    "work.next.text": "نستقبل الآن أوائل عملائنا. أخبرنا بأكثر ما يسأل عنه عملاؤك، وسنعرض لك نموذجًا مبنيًا على معلوماتك.",
    "work.next.cta": "اطلب عرضًا تجريبيًا مجانيًا",

    "pricing.title": "الأسعار",
    "pricing.note": "اختر الخدمات للحصول على تقدير بالجنيه الإسترليني (£).",
    "pricing.services": "خدمات المشروع",
    "pricing.widget.price": "ابتداءً من <strong>£200</strong> للإعداد + <strong>£25</strong> شهريًا",
    "pricing.widget.text": "نافذة دردشة واحدة على موقعك الحالي مرتبطة بمستندات عملك. يشمل السعر الاستضافة واستخدام الذكاء الاصطناعي والتحديثات.",
    "pricing.whatsapp.price": "ابتداءً من <strong>£350</strong> للإعداد + <strong>£60</strong> شهريًا",
    "pricing.whatsapp.text": "رقم واتساب واحد مع الاستضافة واستخدام الذكاء الاصطناعي والصيانة. يشمل حتى 2,000 رسالة شهريًا.",
    "pricing.website.price": "ابتداءً من <strong>£350</strong> للموقع",
    "pricing.website.text": "تصميم وتطوير حتى خمس صفحات. النطاق والاستضافة غير مشمولين.",

    "plan.title": "تقدير التكلفة",
    "plan.clear": "مسح",
    "plan.empty": "اختر خدمة للبدء.",
    "plan.setup": "تكلفة لمرة واحدة",
    "plan.monthly": "التكلفة الشهرية",
    "plan.note": "سنتفق معك على نطاق العمل والسعر النهائي قبل البدء.",

    "contact.title": "لنتحدث عن مشروعك",
    "contact.text": "أخبرنا بما تريد بناءه وكيف سيستخدمه عملاؤك، وسنناقش معك نطاق العمل والسعر.",
    "contact.email": "البريد الإلكتروني",
    "contact.phone": "واتساب / هاتف",
    "contact.location": "الموقع",
    "contact.place": "فاماغوستا، شمال قبرص",

    "quote.request": "اطلب عرض سعر",
    "quote.close": "إغلاق طلب عرض السعر",
    "quote.message": "رسالتك",
    "quote.note": "عدّل طلبك هنا، ثم أرسله عبر واتساب أو تطبيق البريد الإلكتروني.",
    "quote.copy": "نسخ"
  };

  // Replaces the texts about prices where prices are hidden.
  const quoteTexts = {
    en: {
      "nav.pricing": "Get a quote",
      "hero.pricing": "Get a quote",
      "pricing.title": "Get a quote",
      "pricing.note": "Choose the services you’re interested in and we’ll send you a price.",
      "plan.title": "Your selection"
    },
    tr: {
      "nav.pricing": "Teklif alın",
      "hero.pricing": "Teklif alın",
      "pricing.title": "Teklif alın",
      "pricing.note": "İlgilendiğiniz hizmetleri seçin, size fiyat gönderelim.",
      "plan.title": "Seçiminiz"
    },
    ar: {
      "nav.pricing": "عرض سعر",
      "hero.pricing": "اطلب عرض سعر",
      "pricing.title": "اطلب عرض سعر",
      "pricing.note": "اختر الخدمات التي تهمك وسنرسل لك السعر.",
      "plan.title": "اختياراتك"
    }
  };

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const params = new URLSearchParams(location.search);
  // ?prices=hide previews the version without prices from Cyprus.
  const showPrices = PRICE_TIME_ZONES.includes(timeZone) && params.get("prices") !== "hide";

  const root = document.documentElement;
  root.classList.toggle("no-prices", !showPrices);
  const description = document.querySelector('meta[name="description"]');
  const toggle = document.querySelector(".lang-toggle");
  const textNodes = [...document.querySelectorAll("[data-i18n]")];
  const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];

  // Keep the English text from the page so switching back restores it exactly.
  const english = {
    title: document.title,
    description: description.content,
    text: new Map(textNodes.map(node => [node, node.innerHTML])),
    attrs: new Map(attrNodes.map(node => [node, node.dataset.i18nAttr.split(";").map(pair => {
      const [attr, key] = pair.split(":");
      return {attr, key, value: node.getAttribute(attr)};
    })]))
  };

  const translations = {tr, ar};
  // The label of the button that switches to each language.
  const switchLabels = {en: "Switch to English", tr: "Türkçe’ye geç", ar: "التبديل إلى العربية"};
  let lang = "en";
  let local = "tr"; // The language the button offers next to English.

  function updateToggle() {
    // The button names the language it switches to.
    const next = lang === "en" ? local : "en";
    toggle.textContent = next.toUpperCase();
    toggle.lang = next;
    toggle.setAttribute("aria-label", switchLabels[next]);
  }

  function apply(next) {
    lang = Object.hasOwn(translations, next) ? next : "en";
    if (lang !== "en") local = lang;
    const words = showPrices ? translations[lang] : {...translations[lang], ...quoteTexts[lang]};
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = words?.["meta.title"] ?? english.title;
    description.content = words?.["meta.description"] ?? english.description;
    for (const node of textNodes) {
      node.innerHTML = words?.[node.dataset.i18n] ?? english.text.get(node);
    }
    for (const [node, pairs] of english.attrs) {
      for (const {attr, key, value} of pairs) node.setAttribute(attr, words?.[key] ?? value);
    }
    updateToggle();
    document.dispatchEvent(new CustomEvent("arvio:langchange", {detail: lang}));
  }

  window.arvioI18n = {
    get lang() { return lang; },
    showPrices,
    // Pick the version of a string written in the scripts.
    t: (en, trText, arText) => ({tr: trText, ar: arText})[lang] ?? en
  };

  // The device's time zone tells us the country. Unlike an IP address, a VPN does not change it.
  const country = {
    "Asia/Riyadh": "SA", "Asia/Aden": "YE", "Asia/Damascus": "SY", "Asia/Beirut": "LB",
    "Asia/Amman": "JO", "Asia/Gaza": "PS", "Asia/Hebron": "PS", "Asia/Baghdad": "IQ",
    "Africa/Cairo": "EG", "Asia/Muscat": "OM", "Asia/Dubai": "AE", "Asia/Qatar": "QA",
    "Asia/Kuwait": "KW", "Asia/Bahrain": "BH",
    "Europe/Istanbul": "TR", "Asia/Istanbul": "TR", "Turkey": "TR"
  }[timeZone];

  toggle.addEventListener("click", () => {
    apply(lang === "en" ? local : "en");
    try { localStorage.setItem("arvioflo-lang-choice", lang); } catch {}
  });

  let saved = null;
  try {
    saved = localStorage.getItem("arvioflo-lang-choice");
    // The old key also stored English for people who never chose it, so only trust Turkish.
    if (!saved && localStorage.getItem("arvioflo-lang") === "tr") saved = "tr";
  } catch {}
  const requested = params.get("lang");
  const opensInArabic = ARABIC_COUNTRIES.includes(country);
  const offersArabic = opensInArabic || ARABIC_BUTTON_COUNTRIES.includes(country);
  const browserIsArabic = /^ar\b/i.test(navigator.language);
  if (offersArabic) local = "ar";
  let initial = "en";
  if (opensInArabic || (offersArabic && browserIsArabic)) initial = "ar";
  else if (TURKISH_COUNTRIES.includes(country)) initial = "tr";
  apply(requested || saved || initial);
})();
