/* Çerez / tarayıcı depolaması onayı. Zorunlu olan: dil tercihi ve bu seçim.
   İsteğe bağlı olan: kişi tanımlamayan günlük ziyaret sayısı — yalnızca kabul edilirse gönderilir.
   [data-consent-open] taşıyan düğmeler pencereyi yeniden açar. */
(() => {
  const KEY = "waesna_consent";
  const TEXT = {
    tr: { h: "Çerezler", p: "Dil tercihinizi tarayıcınızda saklarız. İzin verirseniz isimsiz ziyaret sayısı da tutarız. Reklam veya takip çerezi kullanmıyoruz.", all: "Kabul et", min: "Yalnızca zorunlu", more: "Gizlilik" },
    en: { h: "Cookies", p: "We keep your language choice in your browser. If you allow it, we also count visits anonymously. We use no advertising or tracking cookies.", all: "Accept", min: "Necessary only", more: "Privacy" }
  };
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };

  function countVisit() {
    const url = typeof CONFIG !== "undefined" ? CONFIG.requestUrl || "" : "";
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) return;
    try {
      if (sessionStorage.getItem("wa_v")) return;
      sessionStorage.setItem("wa_v", "1");
      const q = new URLSearchParams(location.search), ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : "";
      const src = q.get("utm_source") || q.get("ref") || (ref && ref !== location.hostname ? ref : "");
      navigator.sendBeacon(url, JSON.stringify({ action: "visit", src: src.slice(0, 60) }));
    } catch (e) {}
  }

  const style = document.createElement("style");
  style.textContent = `.cc{position:fixed;z-index:50;left:16px;bottom:16px;width:min(380px,100% - 32px);background:#fff;color:#0c0c0c;border:1px solid #0c0c0c;border-radius:16px;padding:18px 20px;box-shadow:0 18px 50px rgba(0,0,0,.18);font-size:14px;line-height:1.5}
.cc[hidden]{display:none}.cc strong{display:block;font-size:17px;margin-bottom:6px}.cc a{color:inherit}
.cc div{display:flex;gap:8px;margin-top:14px}.cc button{flex:1;font:500 14px inherit;font-family:inherit;padding:9px 10px;border-radius:10px;border:1px solid #0c0c0c;background:#fff;color:#0c0c0c;cursor:pointer}
.cc button[data-v="all"]{background:#0c0c0c;color:#fff}`;
  document.head.append(style);

  const box = document.createElement("section");
  box.className = "cc"; box.hidden = !!read();
  document.body.append(box);

  function render() {
    const en = document.documentElement.lang !== "tr", t = TEXT[en ? "en" : "tr"];
    box.setAttribute("aria-label", t.h);
    box.innerHTML = `<strong>${t.h}</strong><p>${t.p} <a href="privacy.html${en ? "#en" : ""}">${t.more}</a></p>
<div><button type="button" data-v="min">${t.min}</button><button type="button" data-v="all">${t.all}</button></div>`;
  }
  box.addEventListener("click", e => {
    const v = e.target.dataset.v;
    if (!v) return;
    try { localStorage.setItem(KEY, v); } catch (err) {}
    box.hidden = true;
    if (v === "all") countVisit();
  });
  document.querySelectorAll("[data-consent-open]").forEach(b => b.addEventListener("click", () => { box.hidden = false; }));
  document.addEventListener("langchange", render);
  render();
  if (read() === "all") countVisit();
})();
