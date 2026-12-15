/* Creatorkassen. Ingen eksterne scripts, ingen sporing. */
(function () {
  "use strict";
  // Forhåndsvisning: formularer sender ikke noget, før en mail- og betalingsløsning er godkendt og koblet på.
  var PREVIEW = true;
  var GRAENSE = 50000;
  var kr = new Intl.NumberFormat("da-DK", { maximumFractionDigits: 0 });

  /* ---------- cookiebanner ---------- */
  var KEY = "ck_valg";
  var hukommelse = false; // reserve, hvis browseren ikke tillader cookies
  function harValg() {
    try { return hukommelse || document.cookie.indexOf(KEY + "=") !== -1; } catch (e) { return hukommelse; }
  }
  function gemValg() {
    hukommelse = true;
    try { document.cookie = KEY + "=kun-noedvendige; max-age=31536000; path=/; SameSite=Lax"; } catch (e) {}
  }
  var banner = document.getElementById("cookie");
  function visBanner() { if (banner) { banner.classList.add("vis"); } }
  function skjulBanner() { if (banner) { banner.classList.remove("vis"); } }
  if (banner) {
    if (!harValg()) { visBanner(); }
    var ok = document.getElementById("cookie-ok");
    var afvis = document.getElementById("cookie-afvis");
    if (ok) ok.addEventListener("click", function () { gemValg(); skjulBanner(); });
    if (afvis) afvis.addEventListener("click", function () { gemValg(); skjulBanner(); });
    var igen = document.getElementById("cookie-igen");
    if (igen) igen.addEventListener("click", function () { visBanner(); var f = document.getElementById("cookie-ok"); if (f) f.focus(); });
  }

  /* ---------- moms-tæller ---------- */
  var tPenge = document.getElementById("t-penge");
  var tGaver = document.getElementById("t-gaver");
  if (tPenge && tGaver) {
    var fyld = document.getElementById("t-fyld");
    var res = document.getElementById("t-res");
    var stat = document.getElementById("t-status");
    var tekst = document.getElementById("t-tekst");
    var tal = function (el) {
      var v = String(el.value).replace(/\./g, "").replace(",", ".").replace(/[^0-9.\-]/g, "");
      var n = parseFloat(v);
      return isFinite(n) && n > 0 ? n : 0;
    };
    var regn = function () {
      var sum = tal(tPenge) + tal(tGaver);
      var andel = sum / GRAENSE;
      fyld.style.width = Math.min(100, andel * 100) + "%";
      fyld.className = "fyld" + (andel >= 1 ? " roed" : andel >= 0.8 ? " gul" : "");
      res.textContent = (Math.round(andel * 1000) / 10).toLocaleString("da-DK") + " % af grænsen";
      var s, t;
      if (andel >= 1) { s = "Rød: ved eller over grænsen."; t = "Tal med en revisor eller ring til Skattestyrelsen på 72 22 28 28."; stat.className = "status roed"; }
      else if (andel >= 0.8) { s = "Gul: tæt på grænsen."; t = "Tal med en revisor, før du tager flere aftaler."; stat.className = "status"; }
      else if (andel >= 0.5) { s = "Opmærksom: over halvdelen."; t = "Hold øje med tallet hver måned."; stat.className = "status"; }
      else { s = "Grøn: under halvdelen af grænsen."; t = "Hold stadig styr på tallet."; stat.className = "status"; }
      stat.textContent = s + " " + kr.format(sum) + " kr. af " + kr.format(GRAENSE) + " kr.";
      tekst.textContent = t;
    };
    tPenge.addEventListener("input", regn);
    tGaver.addEventListener("input", regn);
    regn();
  }

  /* ---------- formularer ---------- */
  var epost = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  document.querySelectorAll("form[data-form]").forEach(function (form) {
    form.setAttribute("novalidate", "novalidate");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var ok = true;
      var foerste = null;
      form.querySelectorAll("[data-krav]").forEach(function (el) {
        var fejl = form.querySelector('[data-fejl-for="' + el.id + '"]');
        var msg = "";
        if (el.type === "checkbox") { if (!el.checked) msg = el.getAttribute("data-krav"); }
        else if (el.type === "email") { if (!epost.test(el.value.trim())) msg = el.getAttribute("data-krav"); }
        else if (!el.value.trim()) { msg = el.getAttribute("data-krav"); }
        if (fejl) fejl.textContent = msg;
        el.setAttribute("aria-invalid", msg ? "true" : "false");
        if (msg) { ok = false; if (!foerste) foerste = el; }
      });
      var svar = form.parentNode.querySelector(".svar");
      if (!ok) { if (svar) svar.classList.remove("vis"); if (foerste) foerste.focus(); return; }
      if (svar) {
        svar.classList.add("vis");
        var note = svar.querySelector(".preview-note");
        if (note) note.style.display = PREVIEW ? "block" : "none";
        svar.setAttribute("tabindex", "-1");
        svar.focus();
      }
      // Her ville dataene blive sendt. I forhåndsvisningen sendes og gemmes intet.
    });
  });
})();
