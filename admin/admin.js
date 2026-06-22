/*
 * Contrôleur de l'interface d'administration.
 * Construit la configuration, génère l'aperçu live et exporte le fichier
 * HTML autonome du quiz. Aucun serveur requis (scripts classiques, pas de fetch).
 */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // --- État applicatif (logo stocké en data URI) -----------------------------
  var state = { logo: "" };

  // Présélections de couleurs.
  var PRESETS = [
    { name: "Océan",    primary: "#0ea5e9", accent: "#0284c7", bg: "#f8fafc", text: "#0f172a" },
    { name: "Émeraude", primary: "#10b981", accent: "#059669", bg: "#f8fafc", text: "#0f172a" },
    { name: "Indigo",   primary: "#6366f1", accent: "#4f46e5", bg: "#f8fafc", text: "#0f172a" },
    { name: "Corail",   primary: "#f43f5e", accent: "#e11d48", bg: "#fff7f7", text: "#0f172a" },
    { name: "Ardoise",  primary: "#334155", accent: "#0ea5e9", bg: "#f1f5f9", text: "#0f172a" },
    { name: "Ambre",    primary: "#f59e0b", accent: "#d97706", bg: "#fffbeb", text: "#1c1917" }
  ];

  var FONTS = [
    { v: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif", l: "Système (sans-serif)" },
    { v: "Georgia, 'Times New Roman', serif", l: "Serif (Georgia)" },
    { v: "'Trebuchet MS', Verdana, sans-serif", l: "Trebuchet" },
    { v: "'Courier New', monospace", l: "Monospace" }
  ];

  // ---------------------------------------------------------------- Rendu UI
  function renderLanguages() {
    var box = $("#languages");
    box.innerHTML = "";
    SUPPORTED_LANGUAGES.forEach(function (lang, i) {
      var id = "lang_" + lang.code;
      var chip = document.createElement("label");
      chip.className = "lang-chip";
      chip.innerHTML =
        '<input type="checkbox" value="' + lang.code + '" id="' + id + '"' +
        (i < 2 ? " checked" : "") + '> <span>' + lang.flag + " " + lang.label + "</span>";
      chip.querySelector("input").addEventListener("change", function () {
        chip.classList.toggle("active", this.checked);
        renderDefaultLang();
        refresh();
      });
      if (i < 2) chip.classList.add("active");
      box.appendChild(chip);
    });
    renderDefaultLang();
  }

  function chosenLanguages() {
    return $$("#languages input:checked").map(function (c) { return c.value; });
  }

  function renderDefaultLang() {
    var sel = $("#defaultLang");
    var prev = sel.value;
    var langs = chosenLanguages();
    sel.innerHTML = "";
    langs.forEach(function (code) {
      var meta = SUPPORTED_LANGUAGES.filter(function (l) { return l.code === code; })[0];
      var o = document.createElement("option");
      o.value = code; o.textContent = meta.flag + " " + meta.label;
      sel.appendChild(o);
    });
    if (langs.indexOf(prev) >= 0) sel.value = prev;
  }

  function availableCount(themeId, complexity) {
    return QUESTIONS.filter(function (q) {
      return q.theme === themeId && (complexity === "all" || String(q.complexity) === String(complexity));
    }).length;
  }

  function renderThemes() {
    var box = $("#themes");
    box.innerHTML = "";
    THEMES.forEach(function (th) {
      var total = availableCount(th.id, "all");
      var block = document.createElement("div");
      block.className = "theme-block";
      block.dataset.theme = th.id;
      block.innerHTML =
        '<div class="head">' +
          '<label><input type="checkbox" class="theme-on" value="' + th.id + '"> ' +
            "<strong>" + th.i18n.fr + "</strong></label>" +
          '<span class="avail">' + total + " dispo.</span>" +
        "</div>" +
        '<div class="controls">' +
          '<div><span class="d">Nombre de questions</span>' +
            '<input type="number" class="theme-count" min="1" max="' + total + '" value="' + Math.min(3, total) + '"></div>' +
          '<div><span class="d">Complexité</span>' +
            '<select class="theme-cx">' +
              '<option value="all">Toutes</option>' +
              '<option value="1">Facile</option>' +
              '<option value="2">Intermédiaire</option>' +
              '<option value="3">Avancé</option>' +
            "</select></div>" +
        "</div>";

      var on = block.querySelector(".theme-on");
      var cx = block.querySelector(".theme-cx");
      var count = block.querySelector(".theme-count");

      on.addEventListener("change", function () { block.classList.toggle("active", this.checked); refresh(); });
      cx.addEventListener("change", function () {
        var avail = availableCount(th.id, this.value);
        count.max = avail;
        if (+count.value > avail) count.value = avail;
        refresh();
      });
      count.addEventListener("input", refresh);
      box.appendChild(block);
    });
  }

  function renderSwatches() {
    var box = $("#swatches");
    PRESETS.forEach(function (p, i) {
      var s = document.createElement("div");
      s.className = "swatch" + (i === 0 ? " active" : "");
      s.style.background = p.primary;
      s.title = p.name;
      s.addEventListener("click", function () {
        $$("#swatches .swatch").forEach(function (e) { e.classList.remove("active"); });
        s.classList.add("active");
        $("#primary").value = p.primary;
        $("#accent").value = p.accent;
        $("#bg").value = p.bg;
        $("#textColor").value = p.text;
        refresh();
      });
      box.appendChild(s);
    });
  }

  function renderFonts() {
    var sel = $("#font");
    FONTS.forEach(function (f) {
      var o = document.createElement("option");
      o.value = f.v; o.textContent = f.l;
      sel.appendChild(o);
    });
  }

  // --------------------------------------------------- Construction config
  function pickQuestions() {
    var shuffle = $("#optShuffle").checked;
    var out = [];
    $$(".theme-block.active").forEach(function (block) {
      var themeId = block.dataset.theme;
      var n = Math.max(1, +block.querySelector(".theme-count").value || 1);
      var cx = block.querySelector(".theme-cx").value;
      var pool = QUESTIONS.filter(function (q) {
        return q.theme === themeId && (cx === "all" || String(q.complexity) === String(cx));
      });
      if (shuffle) pool = shuffled(pool);
      out = out.concat(pool.slice(0, n));
    });
    if (shuffle) out = shuffled(out);
    return out;
  }

  function shuffled(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildConfig() {
    var langs = chosenLanguages();
    if (langs.length === 0) langs = ["fr"];
    var defaultLang = $("#defaultLang").value || langs[0];

    var ui = {};
    var themeLabels = {};
    langs.forEach(function (code) { ui[code] = QUIZ_UI[code] || QUIZ_UI.fr; });
    THEMES.forEach(function (th) {
      themeLabels[th.id] = {};
      langs.forEach(function (code) { themeLabels[th.id][code] = th.i18n[code] || th.i18n.fr; });
    });

    return {
      client: { name: ($("#clientName").value || "").trim() || "Client", logo: state.logo },
      theme: {
        primary: $("#primary").value, accent: $("#accent").value,
        bg: $("#bg").value, text: $("#textColor").value, font: $("#font").value
      },
      languages: langs,
      defaultLang: defaultLang,
      ui: ui,
      themeLabels: themeLabels,
      features: {
        feedback: $("#optFeedback").checked,
        results: $("#optResults").checked,
        certificate: $("#optCert").checked,
        csv: $("#optCsv").checked,
        shuffle: $("#optShuffle").checked,
        passing: Math.min(100, Math.max(0, +$("#optPassing").value || 70))
      },
      questions: pickQuestions()
    };
  }

  // ------------------------------------------ Génération du document quiz
  function getRuntimeTemplate() {
    var raw = $("#quiz-runtime-template").textContent;
    // Restaure les balises de fermeture échappées dans le gabarit.
    return raw.replace(/<\\\/script>/g, "</script>");
  }

  function buildQuizDocument(config) {
    var tpl = getRuntimeTemplate();
    // Échappe </ et <! pour qu'aucun contenu ne ferme prématurément le <script>.
    var json = JSON.stringify(config).replace(/<\//g, "<\\/").replace(/<!/g, "<\\!");
    return tpl.replace("/*__QUIZ_CONFIG__*/null", json);
  }

  function slugify(s) {
    return (s || "client").toLowerCase()
      .normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "client";
  }

  // --------------------------------------------------------- Aperçu / export
  var refreshTimer = null;
  function refresh() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(doRefresh, 200);
  }

  function doRefresh() {
    var config = buildConfig();
    var n = config.questions.length;
    $("#qCount").textContent = n + " question" + (n > 1 ? "s" : "");
    var frame = $("#preview");
    var empty = $("#previewEmpty");
    if (n === 0) {
      frame.style.display = "none";
      empty.style.display = "block";
      return;
    }
    empty.style.display = "none";
    frame.style.display = "block";
    frame.srcdoc = buildQuizDocument(config);
  }

  function exportFile() {
    var config = buildConfig();
    if (config.questions.length === 0) {
      toast("Sélectionnez au moins un thème avec des questions.", true);
      return;
    }
    var html = buildQuizDocument(config);
    var blob = new Blob([html], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "sensibilisation-" + slugify(config.client.name) + ".html";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast("Fichier exporté : " + a.download);
  }

  function toast(msg, isError) {
    var t = $("#toast");
    t.textContent = msg;
    t.className = "toast show" + (isError ? " error" : "");
    setTimeout(function () { t.className = "toast" + (isError ? " error" : ""); }, 3200);
  }

  // ------------------------------------------------------------------- Init
  function init() {
    renderLanguages();
    renderThemes();
    renderSwatches();
    renderFonts();

    // Valeurs par défaut des couleurs (preset Océan).
    $("#primary").value = PRESETS[0].primary;
    $("#accent").value = PRESETS[0].accent;
    $("#bg").value = PRESETS[0].bg;
    $("#textColor").value = PRESETS[0].text;

    // Logo.
    $("#logoInput").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        state.logo = reader.result;
        $("#logoPreview").innerHTML = '<img src="' + state.logo + '" alt="logo">';
        refresh();
      };
      reader.readAsDataURL(f);
    });
    $("#logoClear").addEventListener("click", function () {
      state.logo = "";
      $("#logoInput").value = "";
      $("#logoPreview").innerHTML = "<span>Aucun logo</span>";
      refresh();
    });

    // Champs déclenchant le rafraîchissement.
    ["clientName", "primary", "accent", "bg", "textColor", "font",
     "defaultLang", "optFeedback", "optResults", "optCert", "optCsv",
     "optShuffle", "optPassing"].forEach(function (id) {
      var el = $("#" + id);
      el.addEventListener("input", refresh);
      el.addEventListener("change", refresh);
    });

    $("#exportBtn").addEventListener("click", exportFile);

    // Active un thème par défaut pour un aperçu immédiat.
    var first = $(".theme-block .theme-on");
    if (first) { first.checked = true; first.dispatchEvent(new Event("change")); }

    doRefresh();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
