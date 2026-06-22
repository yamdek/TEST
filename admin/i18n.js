/*
 * Langues supportées et libellés d'interface.
 * - SUPPORTED_LANGUAGES : langues proposées au paramétrage (et dans le quiz).
 * - QUIZ_UI            : textes de l'habillage du quiz exporté, par langue.
 *                        Embarqués dans le fichier final selon les langues choisies.
 *
 * Pour ajouter une langue : ajoutez une entrée dans SUPPORTED_LANGUAGES et le
 * bloc correspondant dans QUIZ_UI (ainsi que, idéalement, les traductions des
 * questions dans data/questions.js).
 */

window.SUPPORTED_LANGUAGES = [
  { code: "fr", label: "Français",  flag: "🇫🇷" },
  { code: "en", label: "English",   flag: "🇬🇧" },
  { code: "es", label: "Español",   flag: "🇪🇸" },
  { code: "de", label: "Deutsch",   flag: "🇩🇪" },
  { code: "it", label: "Italiano",  flag: "🇮🇹" },
  { code: "zh", label: "中文",       flag: "🇨🇳" }
];

// Textes de l'habillage du quiz (boutons, écrans, résultats…), par langue.
window.QUIZ_UI = {
  fr: {
    moduleTitle: "Sensibilisation à la cybersécurité", intro: "Testez et renforcez vos réflexes face aux risques numériques.",
    start: "Commencer", next: "Suivant", finish: "Terminer", validate: "Valider",
    question: "Question", of: "sur", yourName: "Votre nom (pour l'attestation)",
    chooseLanguage: "Choisir la langue", begin: "Démarrer le questionnaire",
    correct: "Bonne réponse", incorrect: "Réponse incorrecte", explanation: "Explication",
    results: "Vos résultats", score: "Score", byTheme: "Résultats par thème",
    passed: "Réussi", failed: "À revoir", restart: "Recommencer",
    certificate: "Attestation de sensibilisation", certIntro: "Ce document atteste que",
    certBody: "a suivi le module de sensibilisation à la cybersécurité",
    certScore: "avec un score de", certDate: "Date", downloadCert: "Télécharger l'attestation",
    print: "Imprimer", exportCsv: "Exporter mes réponses (CSV)", selectAtLeastOne: "Sélectionnez au moins une réponse.",
    multipleHint: "Plusieurs réponses possibles", congrats: "Félicitations !", keepLearning: "Continuez à vous former."
  },
  en: {
    moduleTitle: "Cybersecurity awareness", intro: "Test and sharpen your reflexes against digital risks.",
    start: "Start", next: "Next", finish: "Finish", validate: "Validate",
    question: "Question", of: "of", yourName: "Your name (for the certificate)",
    chooseLanguage: "Choose language", begin: "Begin the quiz",
    correct: "Correct answer", incorrect: "Incorrect answer", explanation: "Explanation",
    results: "Your results", score: "Score", byTheme: "Results by theme",
    passed: "Passed", failed: "To review", restart: "Restart",
    certificate: "Awareness certificate", certIntro: "This document certifies that",
    certBody: "completed the cybersecurity awareness module",
    certScore: "with a score of", certDate: "Date", downloadCert: "Download certificate",
    print: "Print", exportCsv: "Export my answers (CSV)", selectAtLeastOne: "Select at least one answer.",
    multipleHint: "Multiple answers possible", congrats: "Congratulations!", keepLearning: "Keep learning."
  },
  es: {
    moduleTitle: "Concienciación en ciberseguridad", intro: "Pon a prueba y refuerza tus reflejos ante los riesgos digitales.",
    start: "Comenzar", next: "Siguiente", finish: "Finalizar", validate: "Validar",
    question: "Pregunta", of: "de", yourName: "Su nombre (para el certificado)",
    chooseLanguage: "Elegir idioma", begin: "Iniciar el cuestionario",
    correct: "Respuesta correcta", incorrect: "Respuesta incorrecta", explanation: "Explicación",
    results: "Sus resultados", score: "Puntuación", byTheme: "Resultados por tema",
    passed: "Aprobado", failed: "A revisar", restart: "Reiniciar",
    certificate: "Certificado de concienciación", certIntro: "Este documento certifica que",
    certBody: "completó el módulo de concienciación en ciberseguridad",
    certScore: "con una puntuación de", certDate: "Fecha", downloadCert: "Descargar certificado",
    print: "Imprimir", exportCsv: "Exportar mis respuestas (CSV)", selectAtLeastOne: "Seleccione al menos una respuesta.",
    multipleHint: "Varias respuestas posibles", congrats: "¡Felicidades!", keepLearning: "Siga formándose."
  },
  de: {
    moduleTitle: "Cybersicherheits-Sensibilisierung", intro: "Testen und schärfen Sie Ihre Reflexe gegen digitale Risiken.",
    start: "Starten", next: "Weiter", finish: "Beenden", validate: "Bestätigen",
    question: "Frage", of: "von", yourName: "Ihr Name (für das Zertifikat)",
    chooseLanguage: "Sprache wählen", begin: "Fragebogen starten",
    correct: "Richtige Antwort", incorrect: "Falsche Antwort", explanation: "Erläuterung",
    results: "Ihre Ergebnisse", score: "Punktzahl", byTheme: "Ergebnisse nach Thema",
    passed: "Bestanden", failed: "Zu wiederholen", restart: "Neu starten",
    certificate: "Sensibilisierungszertifikat", certIntro: "Dieses Dokument bestätigt, dass",
    certBody: "das Modul zur Cybersicherheits-Sensibilisierung absolviert hat",
    certScore: "mit einer Punktzahl von", certDate: "Datum", downloadCert: "Zertifikat herunterladen",
    print: "Drucken", exportCsv: "Meine Antworten exportieren (CSV)", selectAtLeastOne: "Wählen Sie mindestens eine Antwort.",
    multipleHint: "Mehrere Antworten möglich", congrats: "Glückwunsch!", keepLearning: "Bilden Sie sich weiter."
  },
  it: {
    moduleTitle: "Sensibilizzazione alla cybersicurezza", intro: "Metti alla prova e rafforza i tuoi riflessi contro i rischi digitali.",
    start: "Inizia", next: "Avanti", finish: "Termina", validate: "Conferma",
    question: "Domanda", of: "di", yourName: "Il tuo nome (per l'attestato)",
    chooseLanguage: "Scegli la lingua", begin: "Avvia il questionario",
    correct: "Risposta corretta", incorrect: "Risposta errata", explanation: "Spiegazione",
    results: "I tuoi risultati", score: "Punteggio", byTheme: "Risultati per tema",
    passed: "Superato", failed: "Da rivedere", restart: "Ricomincia",
    certificate: "Attestato di sensibilizzazione", certIntro: "Questo documento attesta che",
    certBody: "ha completato il modulo di sensibilizzazione alla cybersicurezza",
    certScore: "con un punteggio di", certDate: "Data", downloadCert: "Scarica l'attestato",
    print: "Stampa", exportCsv: "Esporta le mie risposte (CSV)", selectAtLeastOne: "Seleziona almeno una risposta.",
    multipleHint: "Più risposte possibili", congrats: "Complimenti!", keepLearning: "Continua a formarti."
  },
  zh: {
    moduleTitle: "网络安全意识", intro: "检验并强化您应对数字风险的意识。",
    start: "开始", next: "下一题", finish: "完成", validate: "确认",
    question: "问题", of: "/", yourName: "您的姓名（用于证书）",
    chooseLanguage: "选择语言", begin: "开始测验",
    correct: "回答正确", incorrect: "回答错误", explanation: "解析",
    results: "您的成绩", score: "得分", byTheme: "各主题成绩",
    passed: "通过", failed: "需复习", restart: "重新开始",
    certificate: "安全意识证书", certIntro: "兹证明",
    certBody: "已完成网络安全意识培训模块",
    certScore: "得分为", certDate: "日期", downloadCert: "下载证书",
    print: "打印", exportCsv: "导出我的答案（CSV）", selectAtLeastOne: "请至少选择一个答案。",
    multipleHint: "可多选", congrats: "恭喜！", keepLearning: "请继续学习。"
  }
};
