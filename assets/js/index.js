/* يوسف رزق – portfolio interactions */
(function () {
  "use strict";

  var html = document.documentElement;

  var store = {
    get: function (key, fallback) {
      try {
        return localStorage.getItem(key) || fallback;
      } catch (e) {
        return fallback;
      }
    },
    set: function (key, value) {
      try {
        localStorage.setItem(key, value);
      } catch (e) {}
    },
    clear: function () {
      try {
        ["yr-theme", "yr-font", "yr-color"].forEach(function (k) {
          localStorage.removeItem(k);
        });
      } catch (e) {}
    }
  };

  /* ---------------- theme (dark / light) ---------------- */
  function applyTheme(theme) {
    var dark = theme === "dark";
    html.classList.toggle("dark", dark);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#0f172a" : "#6366f1");
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
    });
  }

  applyTheme(store.get("yr-theme", "dark"));

  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = html.classList.contains("dark") ? "light" : "dark";
      store.set("yr-theme", next);
      applyTheme(next);
    });
  });

  /* ---------------- mobile menu ---------------- */
  var menuBtn = document.getElementById("mobile-menu-button");
  var menuPanel = document.getElementById("mobile-menu");

  function setMenu(open) {
    if (!menuPanel || !menuBtn) return;
    menuPanel.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    var icon = menuBtn.querySelector("i");
    if (icon) icon.className = open ? "fa-solid fa-xmark text-xl" : "fa-solid fa-bars text-xl";
  }

  if (menuBtn && menuPanel) {
    menuBtn.addEventListener("click", function () {
      setMenu(!menuPanel.classList.contains("open"));
    });
    menuPanel.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });
  }

  /* ---------------- appearance settings ---------------- */
  var settingsBtn = document.getElementById("settings-toggle");
  var settingsPanel = document.getElementById("settings-sidebar");
  var settingsClose = document.getElementById("close-settings");

  function setSettings(open) {
    if (!settingsPanel) return;
    settingsPanel.classList.toggle("translate-x-full", !open);
    settingsPanel.setAttribute("aria-hidden", open ? "false" : "true");
    if (settingsBtn) {
      settingsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      settingsBtn.classList.toggle("opacity-0", open);
      settingsBtn.classList.toggle("invisible", open);
    }
  }

  if (settingsBtn) {
    settingsBtn.addEventListener("click", function () {
      setSettings(settingsPanel.classList.contains("translate-x-full"));
    });
  }
  if (settingsClose) settingsClose.addEventListener("click", function () { setSettings(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      setSettings(false);
      setMenu(false);
    }
  });

  /* ---------------- fonts ---------------- */
  var FONTS = ["tajawal", "alexandria", "cairo"];

  function applyFont(font) {
    if (FONTS.indexOf(font) === -1) font = "tajawal";
    FONTS.forEach(function (f) { html.classList.remove("font-" + f); });
    html.classList.add("font-" + font);
    document.querySelectorAll(".font-option").forEach(function (btn) {
      var on = btn.getAttribute("data-font") === font;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-checked", on ? "true" : "false");
    });
  }

  applyFont(store.get("yr-font", "tajawal"));

  document.querySelectorAll(".font-option").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var font = btn.getAttribute("data-font");
      store.set("yr-font", font);
      applyFont(font);
    });
  });

  /* ---------------- theme colours ---------------- */
  var COLORS = [
    { name: "بنفسجي", primary: "#6366f1", secondary: "#8b5cf6", accent: "#ec4899" },
    { name: "أزرق", primary: "#2563eb", secondary: "#3b82f6", accent: "#06b6d4" },
    { name: "أخضر", primary: "#059669", secondary: "#10b981", accent: "#14b8a6" },
    { name: "أحمر", primary: "#e11d48", secondary: "#f43f5e", accent: "#f97316" },
    { name: "برتقالي", primary: "#ea580c", secondary: "#f59e0b", accent: "#eab308" },
    { name: "سماوي", primary: "#0284c7", secondary: "#38bdf8", accent: "#22d3ee" },
    { name: "وردي", primary: "#db2777", secondary: "#ec4899", accent: "#a855f7" },
    { name: "رمادي", primary: "#475569", secondary: "#64748b", accent: "#94a3b8" }
  ];

  var colorsGrid = document.getElementById("theme-colors-grid");

  function applyColor(index) {
    var color = COLORS[index] || COLORS[0];
    html.style.setProperty("--color-primary", color.primary);
    html.style.setProperty("--color-secondary", color.secondary);
    html.style.setProperty("--color-accent", color.accent);
    document.querySelectorAll(".theme-color").forEach(function (btn) {
      btn.classList.toggle("active", Number(btn.getAttribute("data-color")) === index);
    });
  }

  if (colorsGrid) {
    COLORS.forEach(function (color, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-color";
      btn.setAttribute("data-color", String(index));
      btn.setAttribute("aria-label", "لون " + color.name);
      btn.style.background =
        "linear-gradient(135deg," + color.primary + "," + color.secondary + " 55%," + color.accent + ")";
      btn.addEventListener("click", function () {
        store.set("yr-color", String(index));
        applyColor(index);
      });
      colorsGrid.appendChild(btn);
    });
  }

  applyColor(Number(store.get("yr-color", "0")));

  /* ---------------- reset ---------------- */
  var resetBtn = document.getElementById("reset-settings");
  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      store.clear();
      applyTheme("dark");
      applyFont("tajawal");
      applyColor(0);
    });
  }

  /* ---------------- scroll to top ---------------- */
  var toTop = document.getElementById("scroll-to-top");
  if (toTop) {
    var onScroll = function () {
      var show = window.scrollY > 400;
      toTop.classList.toggle("opacity-0", !show);
      toTop.classList.toggle("invisible", !show);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- project filters ---------------- */
  var filters = Array.prototype.slice.call(document.querySelectorAll(".portfolio-filter"));
  var projects = Array.prototype.slice.call(document.querySelectorAll(".portfolio-item"));

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var filter = btn.getAttribute("data-filter");
      filters.forEach(function (other) {
        var on = other === btn;
        other.classList.toggle("active", on);
        other.setAttribute("aria-pressed", on ? "true" : "false");
      });
      projects.forEach(function (item) {
        var show = filter === "all" || item.getAttribute("data-category") === filter;
        item.classList.toggle("is-hidden", !show);
      });
    });
  });
})();
