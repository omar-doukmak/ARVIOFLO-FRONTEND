"use strict";

// English is the text written in index.html. Turkish replaces it when the
// visitor presses the TR button, and the choice is remembered on this device.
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

    "nav.faq": "SSS",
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
    "work.next.cta": "Ücretsiz demo isteyin",

    "faq.title": "İşletmelerin bize sorduğu sorular",
    "faq.text": "Sorunuzu bulamadınız mı? WhatsApp’tan yazın, cevaplayalım.",
    "faq.1.q": "Asistan cevabı bilmezse ne olur?",
    "faq.1.a": "Tahmin yürütmek yerine bilmediğini söyler ve konuşmayı ekibinize aktarır, böylece bir kişi cevap verebilir. Yalnızca bize verdiğiniz bilgilerle cevap verir.",
    "faq.2.q": "İşletme bilgilerim güvende mi?",
    "faq.2.a": "Yalnızca bizimle paylaşmayı seçtiğiniz belgeleri kullanırız. Verileriniz asla satılmaz ve kullandığımız yapay zekâ sağlayıcısı modellerini sizin konuşmalarınızla eğitmez.",
    "faq.3.q": "Kurulum ne kadar sürer?",
    "faq.3.a": "Belgelerinizi aldıktan sonra çoğu asistan bir ila iki hafta içinde hazır olur. Yayına almadan önce sizinle birlikte test ederiz.",
    "faq.4.q": "Hangi dilleri konuşabilir?",
    "faq.4.a": "Türkçe, İngilizce, Rusça, Arapça ve daha birçok dil. Belgeleriniz tek bir dilde olsa bile müşteriye kendi dilinde cevap verir.",
    "faq.5.q": "Yeni bir WhatsApp numarası gerekir mi?",
    "faq.5.a": "Genellikle hayır. Çoğu durumda mevcut işletme numaranızı bağlayabiliriz. Bu mümkün değilse yeni bir numara kurmanıza yardımcı oluruz.",
    "faq.6.q": "Fiyatları veya bilgileri daha sonra değiştirebilir miyim?",
    "faq.6.a": "Evet. Yeni fiyatları veya kuralları bize gönderin, asistanı güncelleyelim. Güncellemeler aylık pakete dahildir.",
    "faq.7.q": "Teknik bilgiye ihtiyacım var mı?",
    "faq.7.a": "Hayır. Kurulum, barındırma ve bakımı biz yaparız. Sizin yalnızca bilgilerinizi göndermeniz yeterli."
  };

  const root = document.documentElement;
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

  let lang = "en";

  function apply(next) {
    lang = next === "tr" ? "tr" : "en";
    const turkish = lang === "tr";
    root.lang = lang;
    document.title = turkish ? tr["meta.title"] : english.title;
    description.content = turkish ? tr["meta.description"] : english.description;
    for (const node of textNodes) {
      node.innerHTML = turkish ? tr[node.dataset.i18n] : english.text.get(node);
    }
    for (const [node, pairs] of english.attrs) {
      for (const {attr, key, value} of pairs) node.setAttribute(attr, turkish ? tr[key] : value);
    }
    // The button names the language it switches to.
    toggle.textContent = turkish ? "EN" : "TR";
    toggle.lang = turkish ? "en" : "tr";
    toggle.setAttribute("aria-label", turkish ? "Switch to English" : "Türkçe’ye geç");
    try { localStorage.setItem("arvioflo-lang", lang); } catch {}
    document.dispatchEvent(new CustomEvent("arvio:langchange", {detail: lang}));
  }

  window.arvioI18n = {
    get lang() { return lang; },
    // Pick the English or Turkish version of a string written in the scripts.
    t: (en, trText) => lang === "tr" ? trText : en
  };

  toggle.addEventListener("click", () => apply(lang === "tr" ? "en" : "tr"));

  let saved = null;
  try { saved = localStorage.getItem("arvioflo-lang"); } catch {}
  const requested = new URLSearchParams(location.search).get("lang");
  apply(requested || saved || "en");
})();
