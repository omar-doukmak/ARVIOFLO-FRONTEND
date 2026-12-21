"use strict";

// The three demos use fictional businesses and passages stored entirely on this page.
const modes = {
  rental: ["dailyrate", "age", "airport"],
  hotel: ["checkin", "breakfast", "parking"],
  realestate: ["viewing", "rent", "deposit"]
};
const i18n = window.arvioI18n ?? {lang: "en", showPrices: true, t: en => en};
const t = i18n.t;

// The chat header shows a fictional WhatsApp business for each demo.
const businesses = {
  rental: {name: "Arvio Car Rental", initial: "C"},
  hotel: {name: "Arvio Hotel", initial: "H"},
  realestate: {name: "Arvio Homes", initial: "H"}
};

// Languages a customer can write in. The business documents stay in the page language.
const customerLanguages = [
  {code: "en", label: "EN", name: "English"},
  {code: "tr", label: "TR", name: "Türkçe"},
  {code: "ru", label: "RU", name: "Русский"},
  {code: "ar", label: "AR", name: "العربية"}
];

// Keeps the pound sign to the left of the number inside right-to-left Arabic text.
function isolatePrices(text, lang) {
  return lang === "ar" ? text.replace(/£[\d,]+/g, "\u2066$&\u2069") : text;
}

// Builds every sample in one language. Labels and documents exist in the page
// languages (English, Turkish, Arabic); questions and answers also exist in Russian.
function makeSamples(lang) {
  const L = texts => isolatePrices(texts[lang] ?? texts.en, lang);
  const pad = hour => String(hour).padStart(2, "0");
  const ruMonths = n => n === 1 ? "1 месяц" : `${n} месяца`;
  const arMonths = n => ({1: "إيجار شهر واحد", 2: "إيجار شهرين", 3: "إيجار ثلاثة أشهر"})[n];
  return {
    dailyrate: {
      label: L({en: "Daily rate", tr: "Günlük fiyat", ar: "السعر اليومي"}),
      title: L({en: "Price list", tr: "Fiyat listesi", ar: "قائمة الأسعار"}),
      question: L({en: "How much is a small automatic car per day?", tr: "Küçük otomatik bir araç günlük ne kadar?",
        ru: "Сколько в день стоит небольшая машина с автоматом?", ar: "كم سعر السيارة الصغيرة الأوتوماتيك في اليوم؟"}),
      setting: L({en: "Daily rate", tr: "Günlük fiyat", ar: "السعر اليومي"}),
      initial: 1,
      variants: [20,25,30].map(price => ({
        label: `£${price}`,
        quote: L({en: `Small automatic: £${price} per day.`, tr: `Küçük otomatik: günlük £${price}.`, ar: `صغيرة أوتوماتيك: £${price} في اليوم.`}),
        answer: L({en: `A small automatic car is £${price} a day, with insurance included.`,
          tr: `Küçük otomatik bir araç sigorta dahil günlük £${price}.`,
          ru: `Небольшая машина с автоматом стоит £${price} в день, страховка включена.`,
          ar: `السيارة الصغيرة الأوتوماتيك بسعر £${price} في اليوم، شاملة التأمين.`})
      })),
      context: L({en: "Rentals of 7 days or more get a 10% discount.", tr: "7 gün ve üzeri kiralamalarda %10 indirim uygulanır.", ar: "خصم 10% عند الاستئجار لمدة 7 أيام أو أكثر."})
    },
    age: {
      label: L({en: "Driver age", tr: "Sürücü yaşı", ar: "عمر السائق"}),
      title: L({en: "Rental requirements", tr: "Kiralama şartları", ar: "شروط الاستئجار"}),
      question: L({en: "Can I rent a car if I’m 21?", tr: "21 yaşındayım, araç kiralayabilir miyim?",
        ru: "Можно арендовать машину, если мне 21 год?", ar: "هل يمكنني استئجار سيارة إذا كان عمري 21 سنة؟"}),
      setting: L({en: "Minimum age", tr: "En düşük yaş"}),
      initial: 0,
      variants: [21,23,25].map(age => ({
        label: `${age}+`,
        quote: L({en: `Drivers must be at least ${age} years old.`, tr: `Sürücü en az ${age} yaşında olmalıdır.`, ar: `يجب ألا يقل عمر السائق عن ${age} سنة.`}),
        answer: age <= 21
          ? L({en: "Yes, you can rent a car from age 21.", tr: "Evet, 21 yaşından itibaren araç kiralayabilirsiniz.",
              ru: "Да, арендовать машину можно с 21 года.", ar: "نعم، يمكنك استئجار سيارة ابتداءً من عمر 21 سنة."})
          : L({en: `Sorry, drivers must be at least ${age} years old.`, tr: `Üzgünüz, sürücünün en az ${age} yaşında olması gerekiyor.`,
              ru: `К сожалению, водителю должно быть не меньше ${age} лет.`, ar: `عذرًا، يجب ألا يقل عمر السائق عن ${age} سنة.`})
      })),
      context: L({en: "You need a driving licence held for at least 2 years.", tr: "En az 2 yıllık ehliyet gereklidir.", ar: "يجب أن يكون قد مضى على رخصة القيادة سنتان على الأقل."})
    },
    airport: {
      label: L({en: "Airport", tr: "Havalimanı", ar: "المطار"}),
      title: L({en: "Delivery options", tr: "Teslimat seçenekleri", ar: "خيارات التوصيل"}),
      question: L({en: "Can you bring the car to Ercan Airport?", tr: "Aracı Ercan Havalimanı’na getirebilir misiniz?",
        ru: "Можете пригнать машину в аэропорт Эрджан?", ar: "هل يمكنكم توصيل السيارة إلى مطار أرجان؟"}),
      setting: L({en: "Airport delivery", tr: "Havalimanı teslimatı"}),
      initial: 0,
      variants: [0,15,25].map(fee => ({
        label: fee ? `£${fee}` : L({en: "Free", tr: "Ücretsiz"}),
        quote: fee
          ? L({en: `Ercan Airport delivery: £${fee}.`, tr: `Ercan Havalimanı teslimatı: £${fee}.`, ar: `التوصيل إلى مطار أرجان: £${fee}.`})
          : L({en: "Free delivery to Ercan Airport.", tr: "Ercan Havalimanı’na ücretsiz teslimat.", ar: "توصيل مجاني إلى مطار أرجان."}),
        answer: fee
          ? L({en: `Yes, we deliver to Ercan Airport for £${fee}.`, tr: `Evet, Ercan Havalimanı’na £${fee} karşılığında teslim ediyoruz.`,
              ru: `Да, доставка в аэропорт Эрджан стоит £${fee}.`, ar: `نعم، نوصل السيارة إلى مطار أرجان مقابل £${fee}.`})
          : L({en: "Yes, we deliver to Ercan Airport for free.", tr: "Evet, Ercan Havalimanı’na ücretsiz teslim ediyoruz.",
              ru: "Да, доставка в аэропорт Эрджан бесплатная.", ar: "نعم، التوصيل إلى مطار أرجان مجاني."})
      })),
      context: L({en: "Send us your flight number and we’ll meet you at arrivals.", tr: "Uçuş numaranızı gönderin, sizi gelen yolcu çıkışında karşılayalım.", ar: "أرسل لنا رقم رحلتك وسنستقبلك في صالة الوصول."})
    },
    checkin: {
      label: L({en: "Check-in", tr: "Giriş", ar: "تسجيل الدخول"}),
      title: L({en: "Arrival guide", tr: "Varış rehberi", ar: "دليل الوصول"}),
      question: L({en: "What time can I check in?", tr: "Saat kaçta giriş yapabilirim?",
        ru: "Во сколько можно заселиться?", ar: "متى يمكنني تسجيل الدخول؟"}),
      setting: L({en: "Check-in time", tr: "Giriş saati"}),
      initial: 1,
      variants: [1,3,5].map(hour => ({
        label: L({en: `${hour} pm`, tr: `${hour + 12}:00`}),
        quote: L({en: `Check-in starts at ${hour} pm.`, tr: `Giriş saati: ${hour + 12}:00 itibarıyla.`, ar: `يبدأ تسجيل الدخول الساعة ${hour + 12}:00.`}),
        answer: L({en: `You can check in from ${hour} pm on your arrival day.`,
          tr: `Varış gününüzde saat ${hour + 12}:00 itibarıyla giriş yapabilirsiniz.`,
          ru: `В день приезда заселение начинается с ${hour + 12}:00.`,
          ar: `يمكنك تسجيل الدخول يوم وصولك ابتداءً من الساعة ${hour + 12}:00.`})
      })),
      context: L({en: "If you arrive early, the front desk can store your bags.", tr: "Erken gelirseniz resepsiyon bavullarınızı saklayabilir.", ar: "إذا وصلت مبكرًا، يمكن للاستقبال الاحتفاظ بحقائبك."})
    },
    breakfast: {
      label: L({en: "Breakfast", tr: "Kahvaltı", ar: "الإفطار"}),
      title: L({en: "Dining hours", tr: "Yemek saatleri", ar: "مواعيد الوجبات"}),
      question: L({en: "When is breakfast served?", tr: "Kahvaltı saat kaçta?",
        ru: "Во сколько завтрак?", ar: "متى يُقدَّم الإفطار؟"}),
      setting: L({en: "Breakfast hours", tr: "Kahvaltı saatleri"}),
      initial: 1,
      variants: [6,7,8].map(hour => ({
        label: L({en: `${hour}–${hour + 3} am`, tr: `${pad(hour)}–${pad(hour + 3)}`}),
        quote: L({en: `Breakfast runs from ${hour} to ${hour + 3} am.`, tr: `Kahvaltı ${pad(hour)}:00 ile ${pad(hour + 3)}:00 arasındadır.`, ar: `الإفطار من ${pad(hour)}:00 حتى ${pad(hour + 3)}:00.`}),
        answer: L({en: `Breakfast is served daily from ${hour} to ${hour + 3} am.`,
          tr: `Kahvaltı her gün ${pad(hour)}:00 ile ${pad(hour + 3)}:00 arasında servis edilir.`,
          ru: `Завтрак подают каждый день с ${pad(hour)}:00 до ${pad(hour + 3)}:00.`,
          ar: `يُقدَّم الإفطار يوميًا من الساعة ${pad(hour)}:00 حتى ${pad(hour + 3)}:00.`})
      })),
      context: L({en: "The buffet is open daily in the ground-floor dining room.", tr: "Açık büfe her gün zemin kattaki restoranda kurulur.", ar: "البوفيه مفتوح يوميًا في مطعم الطابق الأرضي."})
    },
    parking: {
      label: L({en: "Parking", tr: "Otopark", ar: "الموقف"}),
      title: L({en: "Parking policy", tr: "Otopark kuralları", ar: "سياسة المواقف"}),
      question: L({en: "Is parking free for guests?", tr: "Misafirler için otopark ücretsiz mi?",
        ru: "Парковка для гостей бесплатная?", ar: "هل موقف السيارات مجاني للنزلاء؟"}),
      setting: L({en: "Parking rate", tr: "Otopark ücreti"}),
      initial: 0,
      variants: [0,10,20].map(fee => ({
        label: fee ? L({en: `£${fee}/day`, tr: `£${fee}/gün`}) : L({en: "Free", tr: "Ücretsiz"}),
        quote: fee
          ? L({en: `Guest parking costs £${fee} a day.`, tr: `Misafir otoparkı günlük £${fee}.`, ar: `موقف النزلاء: £${fee} في اليوم.`})
          : L({en: "Guest parking is free.", tr: "Misafir otoparkı ücretsizdir.", ar: "موقف السيارات مجاني للنزلاء."}),
        answer: fee
          ? L({en: `No, parking costs £${fee} a day for guests.`, tr: `Hayır, misafirler için otopark günlük £${fee}.`,
              ru: `Нет, парковка для гостей стоит £${fee} в день.`, ar: `لا، موقف السيارات للنزلاء بسعر £${fee} في اليوم.`})
          : L({en: "Yes, you can park for free during your stay.", tr: "Evet, konaklamanız boyunca ücretsiz park edebilirsiniz.",
              ru: "Да, парковка бесплатная на всё время проживания.", ar: "نعم، يمكنك ركن سيارتك مجانًا طوال إقامتك."})
      })),
      context: L({en: "Register your license plate at reception when you check in.", tr: "Giriş yaparken plakanızı resepsiyona kaydettirin.", ar: "سجّل رقم لوحة سيارتك لدى الاستقبال عند تسجيل الدخول."})
    },
    viewing: {
      label: L({en: "Viewings", tr: "Daire gezme", ar: "المعاينة"}),
      title: L({en: "Viewing schedule", tr: "Gezme programı", ar: "مواعيد المعاينة"}),
      question: L({en: "Can I view the apartment on Sunday?", tr: "Daireyi pazar günü görebilir miyim?",
        ru: "Можно посмотреть квартиру в воскресенье?", ar: "هل يمكنني معاينة الشقة يوم الأحد؟"}),
      setting: L({en: "Viewing days", tr: "Gezme günleri"}),
      initial: 1,
      variants: [
        {label: L({en: "Mon–Fri", tr: "Pzt–Cum"}), quote: L({en: "Viewings: Mon–Fri, 10 am–6 pm.", tr: "Gezme: Pzt–Cum, 10:00–18:00.", ar: "الاثنين إلى الجمعة، من 10:00 حتى 18:00."}),
         answer: L({en: "Sorry, we only do viewings Monday to Friday, 10 am to 6 pm. Shall I book you in for Monday?",
           tr: "Üzgünüz, daire gezmeleri yalnızca pazartesi–cuma 10:00–18:00 arasında. Sizi pazartesiye ayarlayayım mı?",
           ru: "К сожалению, показы только с понедельника по пятницу, с 10:00 до 18:00. Записать вас на понедельник?",
           ar: "عذرًا، المعاينات من الاثنين إلى الجمعة فقط، من 10:00 حتى 18:00. هل أحجز لك موعدًا يوم الاثنين؟"})},
        {label: L({en: "Mon–Sat", tr: "Pzt–Cmt"}), quote: L({en: "Viewings: Mon–Sat, 10 am–6 pm.", tr: "Gezme: Pzt–Cmt, 10:00–18:00.", ar: "الاثنين إلى السبت، من 10:00 حتى 18:00."}),
         answer: L({en: "We don’t do viewings on Sunday, but Saturday is open from 10 am to 6 pm. Shall I book a time?",
           tr: "Pazar günü gezme yapmıyoruz ama cumartesi 10:00–18:00 arası müsaitiz. Size bir saat ayarlayayım mı?",
           ru: "В воскресенье показов нет, но в субботу можно с 10:00 до 18:00. Записать вас?",
           ar: "لا توجد معاينات يوم الأحد، لكن السبت متاح من 10:00 حتى 18:00. هل أحجز لك موعدًا؟"})},
        {label: L({en: "Every day", tr: "Her gün"}), quote: L({en: "Viewings: daily, 10 am–6 pm.", tr: "Gezme: her gün, 10:00–18:00.", ar: "يوميًا، من 10:00 حتى 18:00."}),
         answer: L({en: "Yes, Sunday viewings are available from 10 am to 6 pm. What time suits you?",
           tr: "Evet, pazar günü 10:00–18:00 arası daireyi görebilirsiniz. Hangi saat size uyar?",
           ru: "Да, в воскресенье показы с 10:00 до 18:00. Какое время вам удобно?",
           ar: "نعم، المعاينة متاحة يوم الأحد من 10:00 حتى 18:00. ما الوقت المناسب لك؟"})}
      ],
      context: L({en: "Send us your name and preferred time on WhatsApp and an agent will confirm.", tr: "Adınızı ve size uygun saati WhatsApp’tan gönderin, danışmanımız onaylasın.", ar: "أرسل اسمك والوقت المناسب لك عبر واتساب وسيؤكد لك أحد وكلائنا الموعد."})
    },
    rent: {
      label: L({en: "Rent", tr: "Kira", ar: "الإيجار"}),
      title: L({en: "Listing: 2+1 apartment", tr: "İlan: 2+1 daire", ar: "إعلان: شقة 2+1"}),
      question: L({en: "How much is the rent for the 2+1 near the university?", tr: "Üniversiteye yakın 2+1 dairenin kirası ne kadar?",
        ru: "Сколько стоит аренда квартиры 2+1 рядом с университетом?", ar: "كم إيجار شقة 2+1 القريبة من الجامعة؟"}),
      setting: L({en: "Monthly rent", tr: "Aylık kira"}),
      initial: 1,
      variants: [400,500,600].map(rent => ({
        label: `£${rent}`,
        quote: L({en: `Monthly rent: £${rent}, furnished.`, tr: `Aylık kira: £${rent}, eşyalı.`, ar: `الإيجار الشهري: £${rent}، مفروشة.`}),
        answer: L({en: `The 2+1 near the university is £${rent} a month, fully furnished.`,
          tr: `Üniversiteye yakın 2+1 daire tam eşyalı, aylık £${rent}.`,
          ru: `Квартира 2+1 рядом с университетом стоит £${rent} в месяц, полностью меблирована.`,
          ar: `إيجار شقة 2+1 القريبة من الجامعة £${rent} شهريًا، مفروشة بالكامل.`})
      })),
      context: L({en: "Electricity and water are paid by the tenant. Internet is included.", tr: "Elektrik ve su kiracıya aittir. İnternet dahildir.", ar: "الكهرباء والماء على المستأجر. الإنترنت مشمول."})
    },
    deposit: {
      label: L({en: "Deposit", tr: "Depozito", ar: "التأمين"}),
      title: L({en: "Rental terms", tr: "Kira şartları", ar: "شروط الإيجار"}),
      question: L({en: "How much deposit do I need to pay?", tr: "Ne kadar depozito ödemem gerekiyor?",
        ru: "Какой нужен депозит?", ar: "كم مبلغ التأمين المطلوب؟"}),
      setting: L({en: "Deposit", tr: "Depozito", ar: "التأمين"}),
      initial: 0,
      variants: [1,2,3].map(months => ({
        label: L({en: months === 1 ? "1 month" : `${months} months`, tr: `${months} ay`}),
        quote: L({en: `Deposit: ${months === 1 ? "one month’s" : months + " months’"} rent.`, tr: `Depozito: ${months} aylık kira.`, ar: `مبلغ التأمين: ${arMonths(months)}.`}),
        answer: L({en: `The deposit is ${months === 1 ? "one month’s" : months + " months’"} rent, returned when you move out.`,
          tr: `Depozito ${months} aylık kira tutarındadır ve taşınırken iade edilir.`,
          ru: `Депозит — арендная плата за ${ruMonths(months)}, его возвращают при выезде.`,
          ar: `مبلغ التأمين يعادل ${arMonths(months)}، ويُعاد عند المغادرة.`})
      })),
      context: L({en: "The deposit is refunded at the end of the contract after the property check.", tr: "Depozito, sözleşme sonunda yapılan daire kontrolünden sonra iade edilir.", ar: "يُعاد مبلغ التأمين في نهاية العقد بعد فحص الشقة."})
    }
  };
}
// Documents follow the page language; the chat follows the customer's language.
let customerLang = null;
const chatLang = () => customerLang ?? i18n.lang;
let samples = makeSamples(i18n.lang);
let chatSamples = makeSamples(chatLang());

const find = selector => document.querySelector(selector);
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const source = find(".source");
const excerpt = find("#excerpt");
const scene = find(".scene");
const wire = find(".wire");
const path = wire.querySelector("path");
const dots = wire.querySelectorAll("circle");
const deck = find(".stack");
const choices = find(".choices");
// Each sample shows its default passage.
function selectedIndex(id) {
  return samples[id].initial;
}
const papers = new Map();
let mode = "rental";
let current;
let animations = [];
let previousScene;

function buildDemo() {
  papers.clear();
  deck.replaceChildren();
  choices.replaceChildren();
  const lines = '<span class="lines"><i></i><i></i><i></i></span>';
  for (const [index, id] of modes[mode].entries()) {
    const data = samples[id];
    const paper = document.createElement("button");
    paper.type = "button";
    paper.className = "paper";
    paper.dataset.slot = 2 - index;
    paper.setAttribute("aria-label", data.title + ". " + data.question);
    paper.innerHTML = `<span class="print"><b>${data.title}</b>${lines}
      <mark><span class="sentence"></span><span class="origin"></span></mark>${lines}</span>`;
    paper.querySelector(".sentence").textContent = data.variants[selectedIndex(id)].quote;
    deck.prepend(paper);
    papers.set(id, paper);

    const choice = document.createElement("button");
    choice.type = "button";
    choice.dataset.id = id;
    choice.setAttribute("aria-label", data.label + ". " + data.question);
    choice.innerHTML = `<svg aria-hidden="true"><use href="#${id}"/></svg>${data.label}`;
    choices.append(choice);
    for (const button of [choice, paper]) {
      button.addEventListener("click", () => choose(id));
    }
  }
  current = modes[mode][0];
  const business = businesses[mode];
  find(".wa-name").textContent = business.name;
  find(".wa-avatar").textContent = business.initial;
  renderSelection();
}

function connect() {
  const frame = scene.getBoundingClientRect();
  const from = papers.get(current).querySelector(".origin").getBoundingClientRect();
  const to = find(".target").getBoundingClientRect();
  const x = from.left - frame.left, y = from.top - frame.top;
  const endX = to.left - frame.left, endY = to.top - frame.top;
  const bend = (endX - x) * .64;
  // On narrow screens the connector runs down the left edge of the chat.
  const rail = frame.width * .024;
  const curve = endY - y > frame.width * .26
    ? `C ${x * .45} ${y}, ${rail} ${y + 6}, ${rail} ${y + 46}
       L ${rail} ${endY - 28} Q ${rail} ${endY}, ${endX} ${endY}`
    : `C ${x + bend} ${y}, ${endX - bend} ${endY}, ${endX} ${endY}`;
  path.setAttribute("d", `M ${x} ${y} ${curve}`);
  [[x,y],[endX,endY]].forEach(([cx,cy],i) => {
    dots[i].setAttribute("cx", cx);
    dots[i].setAttribute("cy", cy);
  });
}

function showExcerpt(open) {
  source.setAttribute("aria-expanded", String(open));
  excerpt.hidden = !open;
}
function stopMotion() {
  animations.forEach(animation => animation.cancel());
  animations = [];
  previousScene?.remove();
  previousScene = null;
}
function animate(element, frames, duration, delay = 0, easing = "ease-out") {
  const animation = element.animate(frames, { duration, delay, fill: "backwards", easing });
  animations.push(animation);
  return animation;
}

function renderSelection() {
  const sample = samples[current];
  const variant = sample.variants[selectedIndex(current)];
  for (const button of choices.children) {
    const pressed = String(button.dataset.id === current);
    button.setAttribute("aria-pressed", pressed);
    papers.get(button.dataset.id).setAttribute("aria-pressed", pressed);
  }
  const chat = chatSamples[current];
  const dir = chatLang() === "ar" ? "rtl" : "ltr";
  for (const node of [find(".question"), find(".response")]) {
    node.lang = chatLang();
    node.dir = dir;
  }
  find(".question").textContent = chat.question;
  papers.get(current).querySelector(".sentence").textContent = variant.quote;
  find(".response").textContent = chat.variants[selectedIndex(current)].answer;
  for (const button of document.querySelectorAll(".scene:not(.previous) .cust-lang button")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === chatLang()));
  }
  find(".source span").textContent = sample.title;
  find("#excerpt strong").textContent = sample.title;
  const mark = document.createElement("mark");
  mark.textContent = variant.quote;
  find("#excerpt p").replaceChildren(mark, " " + (variant.context ?? sample.context));
  connect();
}


// A non-interactive snapshot fades out while the real controls are already live.
function crossfade(update) {
  if (reduced.matches) {
    update();
    animate(scene, {opacity:[.6, 1]}, 105);
    return;
  }
  const old = scene.cloneNode(true);
  old.inert = true;
  old.setAttribute("aria-hidden", "true");
  old.classList.add("previous");
  old.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
  scene.after(old);
  previousScene = old;
  update();
  animate(scene, {opacity:[.12, 1]}, 190);
  animate(old, {opacity:[1, 0]}, 190).onfinish = () => {
    old.remove();
    if (previousScene === old) previousScene = null;
  };
}

function pose(paper) {
  const style = getComputedStyle(paper);
  return {transform:style.transform, boxShadow:style.boxShadow};
}

function choose(id) {
  showExcerpt(false);
  if (current === id) return;
  const incoming = papers.get(id);
  const outgoing = papers.get(current);
  // Take the actual in-flight poses first, so a new click can reverse a swap.
  const starts = new Map(Array.from(papers.values(), card => [card, pose(card)]));
  stopMotion();
  function swap() {
    outgoing.dataset.slot = incoming.dataset.slot;
    incoming.dataset.slot = "2";
    current = id;
    renderSelection();
  }
  if (reduced.matches) return crossfade(swap);
  swap();

  const raised = "-.6cqw .3cqw 0 #303841, -.8cqw .4cqw 0 #464b52, -2cqw 2cqw 2.5cqw #0008, -3cqw 4cqw 6cqw #000b";
  const ease = "cubic-bezier(.18,.7,.28,1)";
  // Exchange depth when the new sheet is most foreshortened.
  animate(outgoing, [
    {...starts.get(outgoing), zIndex:4, easing:"ease-out"},
    {offset:.32, transform:"translate3d(12cqw,16cqw,-2cqw) rotateY(-19deg) rotateX(-6deg) rotateZ(-3deg)", zIndex:4, easing:ease},
    {...pose(outgoing), zIndex:Number(outgoing.dataset.slot)+1}
  ], 385, 0, "linear");
  animate(incoming, [
    {...starts.get(incoming), zIndex:3, easing:"ease-out"},
    {offset:.31, zIndex:3},
    {offset:.32, transform:"translate3d(1cqw,4cqw,7cqw) rotateY(43deg) rotateX(5deg) rotateZ(-11deg)", boxShadow:raised, zIndex:5, easing:ease},
    {...pose(incoming), zIndex:5}
  ], 405, 0, "linear").onfinish = connect;
  for (const [card, start] of starts) {
    if (card !== incoming && card !== outgoing && start.transform !== pose(card).transform) {
      animate(card, [start, pose(card)], 180);
    }
  }
  // Keep the type attached to the paper when changing between compact and front styles.
  if (matchMedia("(min-width:741px)").matches) {
    animate(outgoing.querySelector(".print"), {transform:["translateY(1.75cqw)","none"]}, 250);
    animate(incoming.querySelector(".print"), {transform:["translateY(-1.75cqw)","none"]}, 300);
  }
  const fade = {opacity:[0,1]};
  animate(outgoing.querySelector("mark"), {opacity:[1,0]}, 85);
  animate(incoming.querySelector("mark"), [
    {clipPath:"inset(0 100% 0 0)"}, {clipPath:"inset(0 0 0 0)"}
  ], 125, 280);
  animate(find(".question"), fade, 125);
  animate(dots[0], fade, 50, 398);
  animate(path, {strokeDasharray:["1","1"],strokeDashoffset:[1,0]}, 100, 405);
  animate(dots[1], fade, 55, 470);
  animate(find(".answer"), fade, 135, 410);
  animate(find(".citation"), fade, 130, 430);
}

find(".modes").addEventListener("change", event => {
  showExcerpt(false);
  stopMotion();
  mode = event.target.value;
  crossfade(buildDemo);
});
find("#try").addEventListener("click", event => {
  event.preventDefault();
  showExcerpt(false);
  const demo = find("#demo");
  const rect = demo.getBoundingClientRect();
  if (rect.bottom > innerHeight || rect.top < 0) demo.scrollIntoView({block:"center"});
  choices.firstElementChild.focus({preventScroll:true});
  if (current === modes[mode][0] && !reduced.matches) {
    showExcerpt(false);
    stopMotion();
    connect();
    animate(papers.get(current).querySelector("mark"), {opacity:[.25,1]}, 180);
    animate(wire, {opacity:[.1,1]}, 220, 90);
    animate(find(".answer"), {opacity:[.25,1]}, 170, 215);
  } else {
    choose(modes[mode][0]);
  }
});
source.addEventListener("click", () => {
  stopMotion();
  connect();
  showExcerpt(excerpt.hidden);
});
find("#excerpt button").addEventListener("click", () => {
  showExcerpt(false);
  source.focus({preventScroll:true});
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !excerpt.hidden) {
    showExcerpt(false);
    source.focus({preventScroll:true});
  }
});
for (const event of ["click", "focusin"]) {
  document.addEventListener(event, e => {
    if (!e.target.closest(".citation")) showExcerpt(false);
  });
}
reduced.addEventListener("change", stopMotion);
new ResizeObserver(() => { stopMotion(); connect(); }).observe(scene);
document.fonts.ready.then(connect);
buildDemo();

// Build both the estimate and the draft from the same visible service selection.
const rates = find(".rates");
const clearServices = find(".clear-services");
const request = find("#request-quote");
const dialog = find("#quote");
const draft = find("#draft");
const copy = find(".copy-request");
const copyStatus = find("#copy-status");
const email = find('.contact-info a[href^="mailto:"]').href;
const whatsapp = find('.contact-info a[href^="https://wa.me/"]').href;
const gbp = new Intl.NumberFormat("en-GB", {style:"currency", currency:"GBP", maximumFractionDigits:0});
let estimateText = "";

function estimate() {
  const selected = [...rates.querySelectorAll("input:checked")];
  const empty = !selected.length;
  const setup = selected.reduce((total, input) => total + Number(input.dataset.setup), 0);
  const monthly = selected.reduce((total, input) => total + Number(input.dataset.monthly || 0), 0);
  const names = selected.map(input => input.labels[0].querySelector(".rate-name").textContent);
  clearServices.disabled = empty;
  request.disabled = empty;
  find(".empty-selection").hidden = !empty;
  find(".line-items").hidden = empty;
  find(".line-items").replaceChildren(...selected.map((input,index) => {
    const row = document.createElement("li");
    row.append(names[index]);
    if (i18n.showPrices) {
      const price = document.createElement("span");
      price.textContent = gbp.format(input.dataset.setup);
      row.append(price);
    }
    return row;
  }));
  const setupTotal = find("#setup-total");
  setupTotal.replaceChildren();
  if (empty) setupTotal.textContent = "—";
  else {
    const from = document.createElement("small");
    from.textContent = t("From ", "Başlangıç ", "ابتداءً من ");
    const amount = document.createElement("bdi");
    amount.textContent = gbp.format(setup);
    setupTotal.append(from, amount);
  }
  find("#monthly-total").textContent = monthly ? gbp.format(monthly) : "—";
  const list = names.map(name => "• " + name).join("\n");
  estimateText = !i18n.showPrices ? t(
    `Hi Arvioflo, could you send me a quote for the following?\n\n${list}\n\nWhat details do you need from me?`,
    `Merhaba Arvioflo, aşağıdakiler için teklif alabilir miyim?\n\n${list}\n\nBenden hangi bilgilere ihtiyacınız var?`,
    `مرحبًا Arvioflo، هل يمكنكم إرسال عرض سعر لما يلي؟\n\n${list}\n\nما التفاصيل التي تحتاجونها مني؟`
  ) : t(
    `Hi Arvioflo, could you send me a quote for the following?\n\n${list}\n\nI saw a starting estimate of ${gbp.format(setup)}${monthly ? ` plus ${gbp.format(monthly)} per month` : ""}. What details do you need from me?`,
    `Merhaba Arvioflo, aşağıdakiler için teklif alabilir miyim?\n\n${list}\n\nBaşlangıç tahmini olarak ${gbp.format(setup)}${monthly ? ` + aylık ${gbp.format(monthly)}` : ""} gördüm. Benden hangi bilgilere ihtiyacınız var?`,
    isolatePrices(`مرحبًا Arvioflo، هل يمكنكم إرسال عرض سعر لما يلي؟\n\n${list}\n\nرأيت تقديرًا مبدئيًا قدره ${gbp.format(setup)}${monthly ? ` بالإضافة إلى ${gbp.format(monthly)} شهريًا` : ""}. ما التفاصيل التي تحتاجونها مني؟`, "ar")
  );
}

rates.addEventListener("change", estimate);
clearServices.addEventListener("click", () => {
  rates.querySelectorAll("input").forEach(input => input.checked = false);
  estimate();
  rates.querySelector("input").focus({preventScroll:true});
});
estimate();

function updateDraftLinks() {
  const text = draft.value.trim();
  copyStatus.textContent = "";
  copy.disabled = !text;
  for (const [selector, base] of [
    ["#quote-whatsapp", whatsapp + "?text="],
    ["#quote-email", email + "?subject=" + encodeURIComponent(t("Project quote request", "Proje teklif isteği", "طلب عرض سعر لمشروع")) + "&body="]
  ]) {
    const link = find(selector);
    if (text) link.href = base + encodeURIComponent(text);
    else link.removeAttribute("href");
    link.setAttribute("aria-disabled", String(!text));
  }
}

request.addEventListener("click", () => {
  // Preserve edits when the same request is reopened.
  if (draft.defaultValue !== estimateText || !draft.value.trim()) {
    draft.defaultValue = estimateText;
    draft.value = estimateText;
  }
  updateDraftLinks();
  dialog.showModal();
});
find(".close-quote").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => {
  if (event.target !== dialog) return;
  const box = dialog.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) dialog.close();
});
draft.addEventListener("input", updateDraftLinks);
copy.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(draft.value.trim());
    copyStatus.textContent = t("Message copied.", "Mesaj kopyalandı.", "تم نسخ الرسالة.");
  } catch {
    draft.focus();
    draft.select();
    copyStatus.textContent = t("Message selected. Use your device’s Copy command.", "Mesaj seçildi. Cihazınızın Kopyala komutunu kullanın.", "تم تحديد الرسالة. استخدم أمر النسخ في جهازك.");
  }
});

// Redraw everything the scripts write when the visitor switches language.
document.addEventListener("arvio:langchange", () => {
  const previous = current;
  samples = makeSamples(i18n.lang);
  chatSamples = makeSamples(chatLang());
  updateWhatsAppButton();
  showExcerpt(false);
  stopMotion();
  buildDemo();
  if (previous !== current && modes[mode].includes(previous)) choose(previous);
  estimate();
  if (dialog.open) updateDraftLinks();
});

// Switching the customer's language changes only the chat, not the documents.
find(".cust-lang").addEventListener("click", event => {
  const button = event.target.closest("button[data-lang]");
  if (!button || button.dataset.lang === chatLang()) return;
  customerLang = button.dataset.lang;
  chatSamples = makeSamples(chatLang());
  showExcerpt(false);
  stopMotion();
  renderSelection();
  if (reduced.matches) return;
  animate(find(".question"), {opacity:[0,1]}, 160);
  animate(find(".answer"), {opacity:[0,1]}, 200, 120);
  animate(wire, {opacity:[.2,1]}, 200, 120);
});

// The floating WhatsApp button opens a chat with a greeting in the page language.
function updateWhatsAppButton() {
  const text = t("Hi Arvioflo, I’d like to know more about your AI assistants.",
                 "Merhaba Arvioflo, yapay zekâ asistanlarınız hakkında bilgi almak istiyorum.",
                 "مرحبًا Arvioflo، أود معرفة المزيد عن مساعدي الذكاء الاصطناعي لديكم.");
  find(".wa-float").href = whatsapp + "?text=" + encodeURIComponent(text);
}
updateWhatsAppButton();
