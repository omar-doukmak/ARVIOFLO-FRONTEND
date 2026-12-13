"use strict";

// The three demos use fictional passages stored entirely on this page.
const modes = {
  rental: ["dailyrate", "age", "airport"],
  hotel: ["checkin", "breakfast", "parking"],
  realestate: ["viewing", "rent", "deposit"]
};
const i18n = window.arvioI18n ?? {lang: "en", t: en => en};
const t = i18n.t;

// Rebuilt whenever the language changes, so every sample reads in the visitor's language.
function makeSamples() {
  return {
    dailyrate: {
      label: t("Daily rate", "Günlük fiyat"),
      title: t("Price list", "Fiyat listesi"),
      question: t("How much is a small automatic car per day?", "Küçük otomatik bir araç günlük ne kadar?"),
      setting: t("Daily rate", "Günlük fiyat"),
      initial: 1,
      variants: [20,25,30].map(price => ({
        label: `£${price}`,
        quote: t(`Small automatic: £${price} per day.`, `Küçük otomatik: günlük £${price}.`),
        answer: t(`A small automatic car is £${price} a day, with insurance included.`,
                  `Küçük otomatik bir araç sigorta dahil günlük £${price}.`)
      })),
      context: t("Rentals of 7 days or more get a 10% discount.", "7 gün ve üzeri kiralamalarda %10 indirim uygulanır.")
    },
    age: {
      label: t("Driver age", "Sürücü yaşı"),
      title: t("Rental requirements", "Kiralama şartları"),
      question: t("Can I rent a car if I’m 21?", "21 yaşındayım, araç kiralayabilir miyim?"),
      setting: t("Minimum age", "En düşük yaş"),
      initial: 0,
      variants: [21,23,25].map(age => ({
        label: t(`${age}+`, `${age}+`),
        quote: t(`Drivers must be at least ${age} years old.`, `Sürücü en az ${age} yaşında olmalıdır.`),
        answer: age <= 21
          ? t("Yes, you can rent a car from age 21.", "Evet, 21 yaşından itibaren araç kiralayabilirsiniz.")
          : t(`Sorry, drivers must be at least ${age} years old.`, `Üzgünüz, sürücünün en az ${age} yaşında olması gerekiyor.`)
      })),
      context: t("You need a driving licence held for at least 2 years.", "En az 2 yıllık ehliyet gereklidir.")
    },
    airport: {
      label: t("Airport", "Havalimanı"),
      title: t("Delivery options", "Teslimat seçenekleri"),
      question: t("Can you bring the car to Ercan Airport?", "Aracı Ercan Havalimanı’na getirebilir misiniz?"),
      setting: t("Airport delivery", "Havalimanı teslimatı"),
      initial: 0,
      variants: [0,15,25].map(fee => ({
        label: fee ? `£${fee}` : t("Free", "Ücretsiz"),
        quote: fee
          ? t(`Ercan Airport delivery: £${fee}.`, `Ercan Havalimanı teslimatı: £${fee}.`)
          : t("Free delivery to Ercan Airport.", "Ercan Havalimanı’na ücretsiz teslimat."),
        answer: fee
          ? t(`Yes, we deliver to Ercan Airport for £${fee}.`, `Evet, Ercan Havalimanı’na £${fee} karşılığında teslim ediyoruz.`)
          : t("Yes, we deliver to Ercan Airport for free.", "Evet, Ercan Havalimanı’na ücretsiz teslim ediyoruz.")
      })),
      context: t("Send us your flight number and we’ll meet you at arrivals.", "Uçuş numaranızı gönderin, sizi gelen yolcu çıkışında karşılayalım.")
    },
    checkin: {
      label: t("Check-in", "Giriş"),
      title: t("Arrival guide", "Varış rehberi"),
      question: t("What time can I check in?", "Saat kaçta giriş yapabilirim?"),
      setting: t("Check-in time", "Giriş saati"),
      initial: 1,
      variants: [1,3,5].map(hour => ({
        label: t(`${hour} pm`, `${hour + 12}:00`),
        quote: t(`Check-in starts at ${hour} pm.`, `Giriş saati: ${hour + 12}:00 itibarıyla.`),
        answer: t(`You can check in from ${hour} pm on your arrival day.`, `Varış gününüzde saat ${hour + 12}:00 itibarıyla giriş yapabilirsiniz.`)
      })),
      context: t("If you arrive early, the front desk can store your bags.", "Erken gelirseniz resepsiyon bavullarınızı saklayabilir.")
    },
    breakfast: {
      label: t("Breakfast", "Kahvaltı"),
      title: t("Dining hours", "Yemek saatleri"),
      question: t("When is breakfast served?", "Kahvaltı saat kaçta?"),
      setting: t("Breakfast hours", "Kahvaltı saatleri"),
      initial: 1,
      variants: [6,7,8].map(hour => ({
        label: t(`${hour}–${hour + 3} am`, `0${hour}–${String(hour + 3).padStart(2, "0")}`),
        quote: t(`Breakfast runs from ${hour} to ${hour + 3} am.`, `Kahvaltı 0${hour}:00 ile ${String(hour + 3).padStart(2, "0")}:00 arasındadır.`),
        answer: t(`Breakfast is served daily from ${hour} to ${hour + 3} am.`, `Kahvaltı her gün 0${hour}:00 ile ${String(hour + 3).padStart(2, "0")}:00 arasında servis edilir.`)
      })),
      context: t("The buffet is open daily in the ground-floor dining room.", "Açık büfe her gün zemin kattaki restoranda kurulur.")
    },
    parking: {
      label: t("Parking", "Otopark"),
      title: t("Parking policy", "Otopark kuralları"),
      question: t("Is parking free for guests?", "Misafirler için otopark ücretsiz mi?"),
      setting: t("Parking rate", "Otopark ücreti"),
      initial: 0,
      variants: [0,10,20].map(fee => ({
        label: fee ? t(`£${fee}/day`, `£${fee}/gün`) : t("Free", "Ücretsiz"),
        quote: fee ? t(`Guest parking costs £${fee} a day.`, `Misafir otoparkı günlük £${fee}.`) : t("Guest parking is free.", "Misafir otoparkı ücretsizdir."),
        answer: fee
          ? t(`No, parking costs £${fee} a day for guests.`, `Hayır, misafirler için otopark günlük £${fee}.`)
          : t("Yes, you can park for free during your stay.", "Evet, konaklamanız boyunca ücretsiz park edebilirsiniz.")
      })),
      context: t("Register your license plate at reception when you check in.", "Giriş yaparken plakanızı resepsiyona kaydettirin.")
    },
    viewing: {
      label: t("Viewings", "Daire gezme"),
      title: t("Viewing schedule", "Gezme programı"),
      question: t("Can I view the apartment on Sunday?", "Daireyi pazar günü görebilir miyim?"),
      setting: t("Viewing days", "Gezme günleri"),
      initial: 1,
      variants: [
        {label: t("Mon–Fri", "Pzt–Cum"), quote: t("Viewings: Mon–Fri, 10 am–6 pm.", "Gezme: Pzt–Cum, 10:00–18:00."),
         answer: t("Sorry, we only do viewings Monday to Friday, 10 am to 6 pm. Shall I book you in for Monday?",
                   "Üzgünüz, daire gezmeleri yalnızca pazartesi–cuma 10:00–18:00 arasında. Sizi pazartesiye ayarlayayım mı?")},
        {label: t("Mon–Sat", "Pzt–Cmt"), quote: t("Viewings: Mon–Sat, 10 am–6 pm.", "Gezme: Pzt–Cmt, 10:00–18:00."),
         answer: t("We don’t do viewings on Sunday, but Saturday is open from 10 am to 6 pm. Shall I book a time?",
                   "Pazar günü gezme yapmıyoruz ama cumartesi 10:00–18:00 arası müsaitiz. Size bir saat ayarlayayım mı?")},
        {label: t("Every day", "Her gün"), quote: t("Viewings: daily, 10 am–6 pm.", "Gezme: her gün, 10:00–18:00."),
         answer: t("Yes, Sunday viewings are available from 10 am to 6 pm. What time suits you?",
                   "Evet, pazar günü 10:00–18:00 arası daireyi görebilirsiniz. Hangi saat size uyar?")}
      ],
      context: t("Send us your name and preferred time on WhatsApp and an agent will confirm.", "Adınızı ve size uygun saati WhatsApp’tan gönderin, danışmanımız onaylasın.")
    },
    rent: {
      label: t("Rent", "Kira"),
      title: t("Listing: 2+1 apartment", "İlan: 2+1 daire"),
      question: t("How much is the rent for the 2+1 near the university?", "Üniversiteye yakın 2+1 dairenin kirası ne kadar?"),
      setting: t("Monthly rent", "Aylık kira"),
      initial: 1,
      variants: [400,500,600].map(rent => ({
        label: `£${rent}`,
        quote: t(`Monthly rent: £${rent}, furnished.`, `Aylık kira: £${rent}, eşyalı.`),
        answer: t(`The 2+1 near the university is £${rent} a month, fully furnished.`, `Üniversiteye yakın 2+1 daire tam eşyalı, aylık £${rent}.`)
      })),
      context: t("Electricity and water are paid by the tenant. Internet is included.", "Elektrik ve su kiracıya aittir. İnternet dahildir.")
    },
    deposit: {
      label: t("Deposit", "Depozito"),
      title: t("Rental terms", "Kira şartları"),
      question: t("How much deposit do I need to pay?", "Ne kadar depozito ödemem gerekiyor?"),
      setting: t("Deposit", "Depozito"),
      initial: 0,
      variants: [1,2,3].map(months => ({
        label: months === 1 ? t("1 month", "1 ay") : t(`${months} months`, `${months} ay`),
        quote: t(`Deposit: ${months === 1 ? "one month’s" : months + " months’"} rent.`, `Depozito: ${months} aylık kira.`),
        answer: t(`The deposit is ${months === 1 ? "one month’s" : months + " months’"} rent, returned when you move out.`,
                  `Depozito ${months} aylık kira tutarındadır ve taşınırken iade edilir.`)
      })),
      context: t("The deposit is refunded at the end of the contract after the property check.", "Depozito, sözleşme sonunda yapılan daire kontrolünden sonra iade edilir.")
    }
  };
}
let samples = makeSamples();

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
const editButton = find(".edit-sample");
const editor = find("#editor");
const options = find(".options");
const resetButton = find(".reset-sample");
// Only the selected sample options are kept, and only until this page reloads.
const sampleSettings = new Map();
function selectedIndex(id) {
  return sampleSettings.get(id) ?? samples[id].initial;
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
  find(".question").textContent = sample.question;
  papers.get(current).querySelector(".sentence").textContent = variant.quote;
  find(".response").textContent = variant.answer;
  find(".source span").textContent = sample.title;
  find("#excerpt strong").textContent = sample.title;
  const mark = document.createElement("mark");
  mark.textContent = variant.quote;
  find("#excerpt p").replaceChildren(mark, " " + (variant.context ?? sample.context));
  connect();
}

function updateOptions() {
  const index = selectedIndex(current);
  [...options.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  resetButton.setAttribute("aria-disabled", String(index === samples[current].initial));
}

function changeSetting(index) {
  if (selectedIndex(current) === index) return;
  showExcerpt(false);
  stopMotion();
  sampleSettings.set(current, index);
  updateOptions();
  renderSelection();
  if (reduced.matches) return;
  animate(papers.get(current).querySelector("mark"), {opacity:[.3,1]}, 145);
  animate(wire, {opacity:[.25,1]}, 175);
  animate(find(".answer"), {opacity:[.25,1]}, 190);
}

function setEditing(open) {
  showExcerpt(false);
  editor.hidden = !open;
  choices.hidden = open;
  editButton.setAttribute("aria-expanded", String(open));
  editButton.setAttribute("aria-label", open ? t("Done editing sample", "Düzenlemeyi bitir") : t("Edit sample", "Örneği düzenle"));
  editButton.querySelector("span").textContent = open ? t("Done", "Bitti") : t("Edit", "Düzenle");
  editButton.querySelector("use").setAttribute("href", open ? "#check" : "#pen");
  if (!open) return;
  stopMotion();
  connect();
  const sample = samples[current];
  find("#setting").textContent = sample.setting;
  options.replaceChildren(...sample.variants.map((variant, index) => {
    const option = document.createElement("button");
    option.type = "button";
    option.textContent = variant.label;
    option.addEventListener("click", () => changeSetting(index));
    return option;
  }));
  updateOptions();
}
editButton.addEventListener("click", () => setEditing(editor.hidden));
resetButton.addEventListener("click", () => changeSetting(samples[current].initial));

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
  setEditing(false);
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
  setEditing(false);
  stopMotion();
  mode = event.target.value;
  crossfade(buildDemo);
});
find("#try").addEventListener("click", event => {
  event.preventDefault();
  setEditing(false);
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
  } else if (event.key === "Escape" && !editor.hidden && scene.contains(event.target)) {
    setEditing(false);
    editButton.focus({preventScroll:true});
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
    const price = document.createElement("span");
    price.textContent = gbp.format(input.dataset.setup);
    row.append(names[index],price);
    return row;
  }));
  const setupTotal = find("#setup-total");
  setupTotal.replaceChildren();
  if (empty) setupTotal.textContent = "—";
  else {
    const from = document.createElement("small");
    from.textContent = t("From ", "Başlangıç ");
    setupTotal.append(from, gbp.format(setup));
  }
  find("#monthly-total").textContent = monthly ? gbp.format(monthly) : "—";
  const list = names.map(name => "• " + name).join("\n");
  estimateText = t(
    `Hi Arvioflo, could you send me a quote for the following?\n\n${list}\n\nI saw a starting estimate of ${gbp.format(setup)}${monthly ? ` plus ${gbp.format(monthly)} per month` : ""}. What details do you need from me?`,
    `Merhaba Arvioflo, aşağıdakiler için teklif alabilir miyim?\n\n${list}\n\nBaşlangıç tahmini olarak ${gbp.format(setup)}${monthly ? ` + aylık ${gbp.format(monthly)}` : ""} gördüm. Benden hangi bilgilere ihtiyacınız var?`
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
    ["#quote-email", email + "?subject=" + encodeURIComponent(t("Project quote request", "Proje teklif isteği")) + "&body="]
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
    copyStatus.textContent = t("Message copied.", "Mesaj kopyalandı.");
  } catch {
    draft.focus();
    draft.select();
    copyStatus.textContent = t("Message selected. Use your device’s Copy command.", "Mesaj seçildi. Cihazınızın Kopyala komutunu kullanın.");
  }
});

// Redraw everything the scripts write when the visitor switches language.
document.addEventListener("arvio:langchange", () => {
  const previous = current;
  samples = makeSamples();
  setEditing(false);
  stopMotion();
  buildDemo();
  if (previous !== current && modes[mode].includes(previous)) choose(previous);
  estimate();
  if (dialog.open) updateDraftLinks();
});
setEditing(false);
