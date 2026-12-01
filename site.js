/* Ana sayfa ve VoyagerOne sayfasının ortak betiği. Türkçe metinler prerender.py ile HTML'e de yazılır. */
const H = {
  "tr": {
    "skip": "İçeriğe geç",
    "scroll": "Aşağı kaydır",
    "nav.plans": "Planlar",
    "nav.download": "İndir",
    "hero.h": "Teknoloji<br>Size Ait.",
    "loci.h": "Yerel Altyapı",
    "loci.p": "Yerel modelle yazılım doğrudan kendi donanımınız üzerinde çalışır. Uzak sunuculara veya bulut sistemlerine bağımlı kalmadan tüm işlem gücünü kendi cihazınızdan yönetirsiniz.",
    "priv.h": "Tavizsiz Veri Gizliliği",
    "priv.p": "Sohbetleriniz, dosyalarınız ve ayarlarınız kendi diskinizde saklanır, bize gönderilmez. Yerel modelle çalışırken mesajlarınız cihazınızdan çıkmaz.",
    "off.h": "Çevrimdışı Çalışma Bağımsızlığı",
    "off.p": "Yerel modelle internet olmadan da sohbet edip çalışabilirsiniz. Web araması ve bulut modelleri bağlantı gerektirir.",
    "sub.h": "Aboneliksiz Kullanım",
    "sub.p": "Tek seferlik lisans ödemesiyle yazılımın süresiz kullanım hakkına sahip olursunuz. Tekrarlayan aylık faturalar veya gizli abonelik maliyetleriyle karşılaşmazsınız.",
    "v1.p": "Yerel yapay zeka kodlama asistanınız.<br>Tam kontrol, maksimum gizlilik.",
    "v1.more": "Daha Fazla Bilgi",
    "loc.h": "Yapay Zeka<br>Sizin Bilgisayarınızda.",
    "loc.p": "Voyager Cihazınızda<br>Yerel Olarak Çalışır.",
    "do.h": "Sadece cevap vermez,<br>işinizi yapar.",
    "do.p": "VoyagerOne, bilgisayarınızı kontrol ederek<br>işlerinizi otomatik olarak tamamlar.",
    "ex.h": "Bilgisayarınızda<br>En Fazla 72 Uzman<br>Birlikte Çalışsın.",
    "ex.p": "32 GB ve üzeri bellekte 72,<br>daha azında 12 kişilik dijital ekip.",
    "pl.h": "Planlarımız",
    "pl.p": "İhtiyaçlarınıza en uygun planı seçin.",
    "pl.popular": "En Popüler",
    "pl.start": "Başla",
    "pl.buy": "Satın Al",
    "pl.free.s": "7 gün deneme",
    "pl.pro.s": "tek seferlik · 1 kullanıcı",
    "pl.team.s": "tek seferlik · 5 kullanıcı",
    "pl.co.s": "tek seferlik · 60 kullanıcı",
    "pl.co.price": "2.499 $",
    "f.chat": "Sohbet",
    "f.web": "Web araması",
    "f.key": "Kendi API anahtarınla model seçme",
    "f.export": "Dışa aktarma",
    "f.quota": "3 saatte 20.000 token",
    "f.nocard": "Kart bilgisi istenmez",
    "f.unlimited": "Sınırsız kullanım",
    "f.pipeline": "Çok ajanlı tam çalışma düzeni",
    "f.api": "VoyagerOne API",
    "f.lifetime": "Süresiz lisans",
    "f.allpro": "Pro'daki her şey",
    "f.allteam": "Team'deki her şey",
    "f.seats5": "5 kullanıcı",
    "f.seats60": "60 kullanıcı",
    "f.org": "Organizasyon yönetimi",
    "f.roles": "Admin ve kullanıcı rolleri",
    "f.perms": "Üye bazında yetkilendirme",
    "f.rolemgmt": "Rol ve yetki yönetimi",
    "ft.privacy": "Gizlilik",
    "ft.terms": "Koşullar",
    "ft.sales": "Satış Koşulları",
    "ft.cookies": "Çerez ayarları",
    "rq.h": "VoyagerOne lisans talebi",
    "rq.lead": "Formu gönderin; ödeme bilgileri e-postanıza iletilir. Havale veya EFT ulaştıktan sonra lisans anahtarınız aynı gün gönderilir.",
    "rq.name": "Ad soyad",
    "rq.email": "E-posta",
    "rq.plan": "Plan",
    "rq.seats": "Kullanıcı sayısı",
    "rq.note": "Not (isteğe bağlı): fatura bilgisi, sorularınız",
    "rq.consent": "Talebimin yanıtlanması için bilgilerimin işlenmesini kabul ediyorum.",
    "rq.privacy": "Aydınlatma metni",
    "rq.terms": "Mesafeli satış sözleşmesini okudum; lisans anahtarı teslim edildiğinde cayma hakkımın kullanılamayacağını kabul ediyorum.",
    "rq.terms.link": "Satış koşulları",
    "rq.need.terms": "Devam etmek için satış koşullarını onaylayın.",
    "rq.send": "Talebi gönder",
    "rq.cancel": "Vazgeç",
    "rq.done": "Kapat",
    "rq.sending": "Gönderiliyor…",
    "rq.ok": "Talebiniz alındı ({id}). Ödeme bilgileri en geç 24 saat içinde e-postanıza gönderilecek.",
    "rq.err": "Talep gönderilemedi. Biraz sonra tekrar deneyin ya da {email} adresine yazın.",
    "rq.wait": "Bu e-posta adresiyle az önce bir talep gönderildi. Birkaç dakika sonra tekrar deneyin.",
    "rq.bad.email": "Geçerli bir e-posta adresi girin.",
    "rq.need.name": "Adınızı girin.",
    "rq.need.consent": "Devam etmek için onay kutusunu işaretleyin.",
    "dl.soon": "Yakında",
    "dl.yours": "Sisteminiz",
    "dl.mac": ".dmg · Apple Silicon",
    "dl.win": ".exe kurulum · 64 bit",
    "dl.lin": ".tar.gz · 64 bit",
    "dl.req": "<b>Gereksinimler</b><br>Mac: Apple Silicon, macOS 14 veya üzeri · Windows 10/11, 64 bit · Linux 64 bit: Ubuntu 24.04 veya üzeri, WebKitGTK 4.1<br>En az 8 GB bellek. Ürün hattı 32 GB altında en fazla 12, 32 GB ve üzerinde en fazla 72 uzmanla çalışır.<br>Bulut modeli için internet; yerel model için ayrıca 2–65 GB boş disk.",
    "dl.h": "İndir"
  },
  "en": {
    "skip": "Skip to content",
    "scroll": "Scroll down",
    "nav.plans": "Plans",
    "nav.download": "Download",
    "hero.h": "Technology<br>Is Yours.",
    "loci.h": "Local Infrastructure",
    "loci.p": "With a local model, the software runs directly on your own hardware. You manage all the processing power from your own device, without depending on remote servers or cloud systems.",
    "priv.h": "Uncompromising Data Privacy",
    "priv.p": "Your chats, files and settings are stored on your own disk and are not sent to us. When you work with a local model, your messages never leave your device.",
    "off.h": "Offline Independence",
    "off.p": "With a local model you can chat and work without the internet. Web search and cloud models need a connection.",
    "sub.h": "No Subscription",
    "sub.p": "A one-time license payment gives you the right to use the software indefinitely. No recurring monthly bills or hidden subscription costs.",
    "v1.p": "Your local AI coding assistant.<br>Full control, maximum privacy.",
    "v1.more": "Learn More",
    "loc.h": "AI<br>On Your Computer.",
    "loc.p": "Voyager runs locally<br>on your device.",
    "do.h": "It doesn't just answer,<br>it does the work.",
    "do.p": "VoyagerOne controls your computer<br>and completes your tasks automatically.",
    "ex.h": "Put Up To<br>72 Experts To Work<br>On Your Computer.",
    "ex.p": "A digital team of 72 with 32 GB of memory<br>or more, 12 with less.",
    "pl.h": "Our Plans",
    "pl.p": "Choose the plan that fits you.",
    "pl.popular": "Most Popular",
    "pl.start": "Get Started",
    "pl.buy": "Buy",
    "pl.free.s": "7-day trial",
    "pl.pro.s": "one-time · 1 user",
    "pl.team.s": "one-time · 5 users",
    "pl.co.s": "one-time · 60 users",
    "pl.co.price": "$2,499",
    "f.chat": "Chat",
    "f.web": "Web search",
    "f.key": "Pick a model with your own API key",
    "f.export": "Export",
    "f.quota": "20,000 tokens per 3 hours",
    "f.nocard": "No card required",
    "f.unlimited": "Unlimited use",
    "f.pipeline": "Full multi-agent workflow",
    "f.api": "VoyagerOne API",
    "f.lifetime": "Lifetime license",
    "f.allpro": "Everything in Pro",
    "f.allteam": "Everything in Team",
    "f.seats5": "5 users",
    "f.seats60": "60 users",
    "f.org": "Organization management",
    "f.roles": "Admin and user roles",
    "f.perms": "Per-member permissions",
    "f.rolemgmt": "Role and permission management",
    "ft.privacy": "Privacy",
    "ft.terms": "Terms",
    "ft.sales": "Terms of Sale",
    "ft.cookies": "Cookie settings",
    "rq.h": "VoyagerOne license request",
    "rq.lead": "Submit the form and payment details will be emailed to you. Your license key is sent the same day the transfer arrives.",
    "rq.name": "Full name",
    "rq.email": "Email",
    "rq.plan": "Plan",
    "rq.seats": "Number of users",
    "rq.note": "Note (optional): invoice details, questions",
    "rq.consent": "I agree to my information being processed to answer this request.",
    "rq.privacy": "Privacy notice",
    "rq.terms": "I have read the distance sales agreement and accept that the right of withdrawal does not apply once the license key is delivered.",
    "rq.terms.link": "Sales terms",
    "rq.need.terms": "Accept the sales terms to continue.",
    "rq.send": "Send request",
    "rq.cancel": "Cancel",
    "rq.done": "Close",
    "rq.sending": "Sending…",
    "rq.ok": "Your request has been received ({id}). Payment details will be emailed within 24 hours.",
    "rq.err": "The request could not be sent. Try again shortly or write to {email}.",
    "rq.wait": "A request was just sent with this email address. Try again in a few minutes.",
    "rq.bad.email": "Enter a valid email address.",
    "rq.need.name": "Enter your name.",
    "rq.need.consent": "Tick the consent box to continue.",
    "dl.soon": "Coming soon",
    "dl.yours": "Your system",
    "dl.mac": ".dmg · Apple Silicon",
    "dl.win": ".exe installer · 64-bit",
    "dl.lin": ".tar.gz · 64-bit",
    "dl.req": "<b>Requirements</b><br>Mac: Apple Silicon, macOS 14 or later · Windows 10/11, 64-bit · Linux 64-bit: Ubuntu 24.04 or later, WebKitGTK 4.1<br>At least 8 GB of memory. The product line runs at most 12 specialists below 32 GB, and at most 72 with 32 GB or more.<br>Cloud models need internet; local models need another 2–65 GB of free disk.",
    "dl.h": "Download"
  }
};
const C = typeof CONFIG !== "undefined" ? CONFIG : {};
const $ = id => document.getElementById(id);
const T = key => (H[document.documentElement.lang] || H.en)[key];

function applyLang(lang) {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach(el => { const v = T(el.dataset.t); if (v != null) el.textContent = v; });
  document.querySelectorAll("[data-th]").forEach(el => { const v = T(el.dataset.th); if (v != null) el.innerHTML = v; });
  document.querySelectorAll("[data-aria]").forEach(el => el.setAttribute("aria-label", T(el.dataset.aria)));
  document.querySelectorAll("[data-lang]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  document.querySelectorAll('a[href^="privacy.html"],a[href^="terms.html"],a[href^="satis.html"]').forEach(a => a.href = a.getAttribute("href").split("#")[0] + (lang === "tr" ? "" : "#en"));
  wireRequestTexts(); wireDownloads();
  document.dispatchEvent(new Event("langchange"));
}
function savedLang() {
  try { const s = localStorage.getItem("waesna_lang"); if (s === "tr" || s === "en") return s; } catch (e) {}
  return (navigator.language || "en").toLowerCase().startsWith("tr") ? "tr" : "en";
}

/* indirmeler: ziyaretçinin sistemi işaretlenir ve başa alınır */
function wireDownloads() {
  const grid = document.querySelector(".dl-grid");
  if (!grid) return;
  const p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || navigator.userAgent;
  const os = /mac/i.test(p) ? "mac" : /win/i.test(p) ? "windows" : /linux|x11/i.test(p) && !/android/i.test(navigator.userAgent) ? "linux" : "";
  grid.querySelectorAll("[data-dl]").forEach(a => {
    const url = ((C.downloads || {})[a.dataset.dl] || "").trim();
    a.querySelector(".yours")?.remove();
    if (/^https:\/\//i.test(url)) a.href = url;
    else { a.setAttribute("aria-disabled", "true"); a.querySelector(".dl-file").textContent = T("dl.soon"); }
    if (a.dataset.dl === os) {
      a.classList.add("mine"); grid.prepend(a);
      const tag = document.createElement("span"); tag.className = "yours"; tag.textContent = T("dl.yours"); a.appendChild(tag);
    }
  });
  document.querySelector("[data-version]").textContent = C.version;
}

/* satın alma: ödeme linki → ödeme sayfası; yoksa talep formu; o da yoksa e-posta */
const REQ = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(C.requestUrl || "") ? C.requestUrl : "";
const SEATS = { pro: 1, team: 5, company: 60 };
const rq = $("rq"), rqForm = $("rqForm"), rqNote = $("rqNote");

function wireRequestTexts() {
  if (!rq) return;
  const en = document.documentElement.lang !== "tr";
  for (const [id, text, link, href] of [["rqConsent", "rq.consent", "rq.privacy", "privacy.html" + (en ? "#en" : "")], ["rqTerms", "rq.terms", "rq.terms.link", "satis.html" + (en ? "#en" : "#tr")]]) {
    const box = $(id), a = document.createElement("a");
    box.textContent = T(text) + " ";
    a.href = href; a.target = "_blank"; a.rel = "noopener"; a.textContent = T(link); box.appendChild(a);
  }
}

function buy(plan) {
  const url = ((C.buy || {})[plan] || "").trim();
  if (/^https:\/\//i.test(url)) { window.open(url, "_blank", "noopener,noreferrer"); return; }
  if (!REQ) { location.href = "mailto:" + C.email + "?subject=" + encodeURIComponent("VoyagerOne " + plan); return; }
  rqNote.textContent = ""; rqNote.className = "note";
  rqForm.plan.value = plan; rqForm.seats.value = SEATS[plan];
  $("rqSend").disabled = false;
  rq.showModal(); rqForm.elements.name.focus();
}

if (rq) {
  document.querySelectorAll("[data-buy]").forEach(b => b.addEventListener("click", () => buy(b.dataset.buy)));
  rqForm.plan.addEventListener("change", () => { rqForm.seats.value = SEATS[rqForm.plan.value] || 1; });
  $("rqClose").onclick = () => rq.close();
  rq.addEventListener("click", e => { if (e.target === rq) rq.close(); });
  rqForm.addEventListener("submit", async e => {
    e.preventDefault();
    const f = rqForm, send = document.getElementById("rqSend"), say = (k, cls) => { rqNote.textContent = k; rqNote.className = "note " + (cls || ""); };
    if (!f.name.value.trim()) { f.name.focus(); return say(T("rq.need.name"), "err"); }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email.value.trim())) { f.email.focus(); return say(T("rq.bad.email"), "err"); }
    if (!f.consent.checked) { f.consent.focus(); return say(T("rq.need.consent"), "err"); }
    if (!f.consent2.checked) { f.consent2.focus(); return say(T("rq.need.terms"), "err"); }
    send.disabled = true; say(T("rq.sending"));
    try {
      const r = await fetch(REQ, { method: "POST", body: JSON.stringify({
        action: "request", name: f.name.value, email: f.email.value, plan: f.plan.value,
        seats: f.seats.value, note: f.note.value, terms: true, website: f.website.value, lang: document.documentElement.lang }) });
      const j = await r.json();
      if (j.ok) { say(T("rq.ok").replace("{id}", j.id || ""), "ok"); f.reset(); send.textContent = T("rq.done"); send.onclick = () => rq.close(); return; }
      say(T(j.error === "email" ? "rq.bad.email" : j.error === "wait" ? "rq.wait" : "rq.err").replace("{email}", CONFIG.email), "err");
    } catch (err) { say(T("rq.err").replace("{email}", CONFIG.email), "err"); }
    send.disabled = false;
  });
}

document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => {
  try { localStorage.setItem("waesna_lang", b.dataset.lang); } catch (e) {}
  applyLang(b.dataset.lang);
}));
applyLang(savedLang());

if (C.email) { const m = $("mail"); m.href = "mailto:" + C.email; m.textContent = C.email; }
if (C.seller && C.seller.taxId) $("salesLink").hidden = false;
$("year").textContent = new Date().getFullYear();

/* bölümün üstü ekranın üst %35'ine gelince animasyon oynar; tamamen çıkınca sıfırlanır */
const enter = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.classList.add("in"); }), { rootMargin: "0px 0px -65% 0px" });
const leave = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) e.target.classList.remove("in"); }));
document.querySelectorAll(".s").forEach(s => { enter.observe(s); leave.observe(s); });
const bar = $("bar");
if (!bar.classList.contains("fixed")) addEventListener("scroll", () => bar.classList.toggle("on", scrollY > innerHeight * .6), { passive: true });
