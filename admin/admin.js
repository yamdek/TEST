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

  // --- Banque de questions : base (data/questions.js) + ajouts importés -------
  // Les ajouts sont fusionnés par id (l'import écrase une entrée de même id) et
  // persistés en localStorage afin de survivre au rechargement de la page.
  var BASE_THEMES = (window.THEMES || []).slice();
  var BASE_QUESTIONS = (window.QUESTIONS || []).slice();
  var STORE_KEY = "cyberAdminBank_v1";
  var additions = loadAdditions();

  function loadAdditions() {
    try { var s = localStorage.getItem(STORE_KEY); if (s) return normalizeBank(JSON.parse(s)); } catch (e) {}
    return { themes: [], questions: [] };
  }
  function saveAdditions() { try { localStorage.setItem(STORE_KEY, JSON.stringify(additions)); } catch (e) {} }

  function dedupeById(arr) {
    var map = {}, order = [];
    arr.forEach(function (it) { if (!(it.id in map)) order.push(it.id); map[it.id] = it; });
    return order.map(function (id) { return map[id]; });
  }
  function rebuildBank() {
    window.THEMES = dedupeById(BASE_THEMES.concat(additions.themes));
    window.QUESTIONS = dedupeById(BASE_QUESTIONS.concat(additions.questions));
  }

  // Valide et nettoie une banque importée (tolérant : ignore les entrées invalides).
  function normalizeBank(obj) {
    var out = { themes: [], questions: [] };
    if (!obj || typeof obj !== "object") return out;
    (Array.isArray(obj.themes) ? obj.themes : []).forEach(function (t) {
      if (!t || t.id == null) return;
      var i18n = (t.i18n && typeof t.i18n === "object") ? t.i18n : { fr: String(t.label || t.id) };
      out.themes.push({ id: String(t.id), i18n: i18n });
    });
    (Array.isArray(obj.questions) ? obj.questions : []).forEach(function (q) {
      if (!q || q.id == null || !q.theme || !q.i18n || typeof q.i18n !== "object") return;
      var type = ["single", "multiple", "truefalse"].indexOf(q.type) >= 0 ? q.type : "single";
      var complexity = [1, 2, 3].indexOf(+q.complexity) >= 0 ? +q.complexity : 2;
      var i18n = {};
      Object.keys(q.i18n).forEach(function (lang) {
        var b = q.i18n[lang];
        if (b && b.question && Array.isArray(b.options) && b.options.length >= 2) {
          i18n[lang] = {
            question: String(b.question),
            options: b.options.map(String),
            explanation: String(b.explanation || "")
          };
        }
      });
      if (Object.keys(i18n).length === 0) return;
      var maxOpts = i18n[Object.keys(i18n)[0]].options.length;
      var correct = (Array.isArray(q.correct) ? q.correct : []).map(Number)
        .filter(function (n) { return !isNaN(n) && n >= 0 && n < maxOpts; });
      if (correct.length === 0) return;
      out.questions.push({ id: String(q.id), theme: String(q.theme), complexity: complexity, type: type, correct: correct, i18n: i18n });
    });
    return out;
  }

  // Fusionne une banque importée dans les ajouts, crée les thèmes manquants,
  // persiste et reconstruit. Retourne le nombre d'éléments réellement ajoutés.
  function applyImport(parsed) {
    var norm = normalizeBank(parsed);
    additions.themes = dedupeById(additions.themes.concat(norm.themes));
    additions.questions = dedupeById(additions.questions.concat(norm.questions));
    // Crée automatiquement un thème pour tout theme.id référencé mais inconnu.
    var known = {};
    BASE_THEMES.concat(additions.themes).forEach(function (t) { known[t.id] = true; });
    norm.questions.forEach(function (q) {
      if (!known[q.theme]) { additions.themes.push({ id: q.theme, i18n: { fr: q.theme } }); known[q.theme] = true; }
    });
    additions.themes = dedupeById(additions.themes);
    saveAdditions();
    rebuildBank();
    return { themes: norm.themes.length, questions: norm.questions.length };
  }

  function downloadJson(filename, obj) {
    var blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  // Modèle d'import téléchargeable (FR + EN, les 3 types de question).
  var IMPORT_TEMPLATE = {
    themes: [
      { id: "mon_theme", i18n: { fr: "Mon thème personnalisé", en: "My custom theme" } }
    ],
    questions: [
      { id: "q_perso_1", theme: "mon_theme", complexity: 1, type: "single", correct: [0],
        i18n: {
          fr: { question: "Question à choix unique ?", options: ["Bonne réponse", "Mauvaise", "Mauvaise"], explanation: "Pourquoi c'est la bonne réponse." },
          en: { question: "Single-choice question?", options: ["Correct answer", "Wrong", "Wrong"], explanation: "Why it is correct." }
        } },
      { id: "q_perso_2", theme: "mon_theme", complexity: 2, type: "multiple", correct: [0, 2],
        i18n: {
          fr: { question: "Question à choix multiple ?", options: ["Bonne", "Mauvaise", "Bonne"], explanation: "Deux bonnes réponses." }
        } },
      { id: "q_perso_3", theme: "mon_theme", complexity: 1, type: "truefalse", correct: [0],
        i18n: {
          fr: { question: "Affirmation vraie ou fausse ?", options: ["Vrai", "Faux"], explanation: "C'est vrai." }
        } }
    ]
  };

  function updateBankStatus() {
    var el = $("#bankStatus");
    if (!el) return;
    var nt = additions.themes.length, nq = additions.questions.length;
    el.textContent = (nt || nq)
      ? "Ajouts importés : " + nt + " thème(s), " + nq + " question(s)."
      : "Aucun ajout importé (banque de base uniquement).";
  }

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
            "<strong>" + (th.i18n.fr || th.i18n[Object.keys(th.i18n)[0]] || th.id) + "</strong></label>" +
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
      langs.forEach(function (code) { themeLabels[th.id][code] = th.i18n[code] || th.i18n.fr || th.id; });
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

  function activateFirstTheme() {
    var first = $(".theme-block .theme-on");
    if (first && !$(".theme-block.active")) { first.checked = true; first.dispatchEvent(new Event("change")); }
  }

  // ------------------------------------------------------------------- Init
  function init() {
    rebuildBank();          // base + ajouts importés persistés
    renderLanguages();
    renderThemes();
    renderSwatches();
    renderFonts();
    updateBankStatus();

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

    // --- Import / gestion de la banque de questions ---
    $("#bankImport").addEventListener("change", function () {
      var f = this.files && this.files[0];
      if (!f) return;
      var reader = new FileReader();
      var input = this;
      reader.onload = function () {
        var parsed;
        try { parsed = JSON.parse(reader.result); }
        catch (e) { toast("JSON invalide : " + e.message, true); input.value = ""; return; }
        var added = applyImport(parsed);
        input.value = "";
        if (added.themes === 0 && added.questions === 0) {
          toast("Aucun thème ni question valide trouvé dans le fichier.", true);
          return;
        }
        renderThemes();
        activateFirstTheme();
        updateBankStatus();
        doRefresh();
        toast("Importé : +" + added.themes + " thème(s), +" + added.questions + " question(s).");
      };
      reader.readAsText(f);
    });
    $("#bankTemplate").addEventListener("click", function () {
      downloadJson("modele-questions.json", IMPORT_TEMPLATE);
    });
    $("#bankExport").addEventListener("click", function () {
      downloadJson("banque-questions.json", { themes: window.THEMES, questions: window.QUESTIONS });
    });
    $("#bankReset").addEventListener("click", function () {
      if (!confirm("Supprimer tous les thèmes et questions importés ? La banque de base est conservée.")) return;
      additions = { themes: [], questions: [] };
      saveAdditions();
      rebuildBank();
      renderThemes();
      activateFirstTheme();
      updateBankStatus();
      doRefresh();
      toast("Ajouts importés supprimés.");
    });

    // Active un thème par défaut pour un aperçu immédiat.
    activateFirstTheme();

    doRefresh();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
