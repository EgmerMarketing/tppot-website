/*
  GA4 (G-53B1SWZ18E) consent gate for The Postpartum OT.
  gtag.js is NOT included in static HTML. This inline script sets Google
  Consent Mode v2 defaults to "denied" for every visitor and loads gtag.js
  only after an unexpired saved "granted" choice (and never when Global
  Privacy Control is enabled). Advertising signals always stay "denied".
*/

export const GA4_MEASUREMENT_ID = "G-53B1SWZ18E";

export const googleTagGateScript = `(function () {
  var GA_ID = "${GA4_MEASUREMENT_ID}";
  var DAY = 86400000;
  var loaded = false;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    wait_for_update: 500,
    region: "AT,BE,BG,HR,CY,CZ,DK,EE,FI,FR,DE,GR,HU,IE,IT,LV,LT,LU,MT,NL,PL,PT,RO,SK,SI,ES,SE,IS,LI,NO,GB,CH,RE,GP,MQ,GF,YT,MF,AX,CA-QC".split(","),
  });

  function gpc() {
    return navigator.globalPrivacyControl === true;
  }

  function stored(purpose) {
    try {
      var saved = JSON.parse(localStorage.getItem("cookie_consent_" + purpose) || "null");
      var choice = saved && saved.choice;
      if ((choice !== "granted" && choice !== "denied") || typeof saved.at !== "number") return null;
      if (choice === "granted" && Date.now() - saved.at >= 365 * DAY) return null;
      return choice;
    } catch (e) {
      return null;
    }
  }

  function analyticsAllowed() {
    if (gpc()) return false;
    return stored("analytics") === "granted";
  }

  function clearAnalyticsCookies() {
    var host = location.hostname;
    var parts = host.split(".");
    var domains = ["", host, "." + host];
    for (var i = 1; i < parts.length - 1; i++) {
      var parent = parts.slice(i).join(".");
      domains.push(parent, "." + parent);
    }
    var names = document.cookie.split(";").map(function (c) {
      return c.split("=")[0].trim();
    });
    names.forEach(function (name) {
      if (!/^(_ga($|_)|_gid$|_gat|_gcl_)/.test(name)) return;
      domains.forEach(function (d) {
        document.cookie = name + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + (d ? "; domain=" + d : "");
      });
    });
  }

  function loadGa() {
    if (
      loaded ||
      Array.prototype.some.call(document.scripts, function (el) {
        return (el.src || "").indexOf("googletagmanager.com/gtag/js?id=" + GA_ID) !== -1;
      })
    ) {
      loaded = true;
      return;
    }
    loaded = true;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
    document.head.appendChild(s);
    gtag("js", new Date());
    gtag("config", GA_ID);
  }

  function apply() {
    var analytics = analyticsAllowed();
    window["ga-disable-" + GA_ID] = !analytics;
    gtag("consent", "update", {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    if (analytics) {
      loadGa();
      return;
    }
    clearAnalyticsCookies();
    if (loaded) location.reload();
  }

  if (window.__tppotGoogleTagGate) {
    window.removeEventListener("consent-change", window.__tppotGoogleTagGate.apply);
    window.removeEventListener("storage", window.__tppotGoogleTagGate.storage);
  }
  var onStorage = function (e) {
    if (e.key === null || e.key === "cookie_consent_analytics") apply();
  };
  window.__tppotGoogleTagGate = { apply: apply, storage: onStorage };
  window.addEventListener("consent-change", apply);
  window.addEventListener("storage", onStorage);
  apply();
})();`;
