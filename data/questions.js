/*
 * Banque de questions de sensibilisation cyber.
 * Source unique du contenu. Chargée comme script classique (compatible file://).
 *
 * Structure :
 *   THEMES    : liste des thèmes, avec libellés multilingues.
 *   QUESTIONS : liste de questions, chacune typée et traduite.
 *
 * Pour ajouter une langue à une question, ajoutez une clé dans `i18n`
 * (ex. "es": { ... }). Si une traduction manque, le quiz retombe sur la
 * langue par défaut du projet.
 *
 * Types de question :
 *   "single"    : un seul bon choix (correct = [index])
 *   "multiple"  : plusieurs bons choix (correct = [i, j, ...])
 *   "truefalse" : vrai/faux (options = [Vrai, Faux], correct = [0] ou [1])
 *
 * Complexité : 1 = facile, 2 = intermédiaire, 3 = avancé.
 */

window.THEMES = [
  { id: "phishing",           i18n: { fr: "Phishing & e-mails piégés", en: "Phishing & malicious e-mails", es: "Phishing y correos maliciosos", de: "Phishing & schädliche E-Mails", it: "Phishing ed e-mail dannose", zh: "网络钓鱼与恶意邮件" } },
  { id: "passwords",          i18n: { fr: "Mots de passe & authentification", en: "Passwords & authentication", es: "Contraseñas y autenticación", de: "Passwörter & Authentifizierung", it: "Password e autenticazione", zh: "密码与身份验证" } },
  { id: "social_engineering", i18n: { fr: "Ingénierie sociale", en: "Social engineering", es: "Ingeniería social", de: "Social Engineering", it: "Ingegneria sociale", zh: "社会工程学" } },
  { id: "data_protection",    i18n: { fr: "Protection des données & RGPD", en: "Data protection & GDPR", es: "Protección de datos y RGPD", de: "Datenschutz & DSGVO", it: "Protezione dei dati e GDPR", zh: "数据保护与GDPR" } },
  { id: "malware",            i18n: { fr: "Malwares & rançongiciels", en: "Malware & ransomware", es: "Malware y ransomware", de: "Malware & Ransomware", it: "Malware e ransomware", zh: "恶意软件与勒索软件" } },
  { id: "remote_work",        i18n: { fr: "Mobilité & télétravail", en: "Mobility & remote work", es: "Movilidad y teletrabajo", de: "Mobilität & Homeoffice", it: "Mobilità e telelavoro", zh: "移动办公与远程工作" } }
];

window.QUESTIONS = [
  // ---------------------------------------------------------------- PHISHING
  {
    id: "ph1", theme: "phishing", complexity: 1, type: "single", correct: [2],
    i18n: {
      fr: { question: "Vous recevez un e-mail urgent vous demandant de cliquer sur un lien pour « vérifier votre compte ». Quel est le bon réflexe ?",
        options: ["Cliquer vite pour ne pas perdre l'accès", "Répondre en donnant vos identifiants", "Ne pas cliquer et vérifier l'expéditeur et l'URL", "Transférer l'e-mail à tous vos collègues"],
        explanation: "L'urgence est un levier classique du phishing. On ne clique pas : on vérifie l'expéditeur réel et l'adresse du lien, et au moindre doute on signale." },
      en: { question: "You receive an urgent e-mail asking you to click a link to “verify your account”. What is the right reflex?",
        options: ["Click quickly so you don't lose access", "Reply with your credentials", "Don't click and check the sender and the URL", "Forward the e-mail to all your colleagues"],
        explanation: "Urgency is a classic phishing lever. Don't click: verify the real sender and the link address, and report it if in doubt." }
    }
  },
  {
    id: "ph2", theme: "phishing", complexity: 2, type: "multiple", correct: [0, 1, 3],
    i18n: {
      fr: { question: "Parmi ces signaux, lesquels doivent éveiller vos soupçons sur un e-mail ? (plusieurs réponses)",
        options: ["Une adresse d'expéditeur légèrement modifiée", "Une demande inhabituelle de virement urgent", "Une signature avec le logo de l'entreprise", "Des fautes et un ton menaçant"],
        explanation: "Adresse falsifiée, demande financière urgente et fautes/menaces sont des signaux forts. Un logo ne prouve rien : il se copie facilement." },
      en: { question: "Which of these signals should raise your suspicion about an e-mail? (multiple answers)",
        options: ["A slightly altered sender address", "An unusual urgent wire-transfer request", "A signature with the company logo", "Typos and a threatening tone"],
        explanation: "Spoofed address, urgent financial request and typos/threats are strong signals. A logo proves nothing: it is trivial to copy." }
    }
  },
  {
    id: "ph3", theme: "phishing", complexity: 2, type: "truefalse", correct: [1],
    i18n: {
      fr: { question: "Survoler un lien avec la souris pour afficher l'URL réelle avant de cliquer est inutile.", options: ["Vrai", "Faux"],
        explanation: "Faux. Survoler le lien révèle la destination réelle et permet de repérer un domaine frauduleux avant de cliquer." },
      en: { question: "Hovering over a link to reveal its real URL before clicking is pointless.", options: ["True", "False"],
        explanation: "False. Hovering reveals the real destination and helps spot a fraudulent domain before clicking." }
    }
  },
  {
    id: "ph4", theme: "phishing", complexity: 3, type: "single", correct: [1],
    i18n: {
      fr: { question: "Le « spear phishing » se distingue du phishing de masse car il :",
        options: ["Utilise uniquement des SMS", "Cible une personne précise avec un message personnalisé", "Est toujours bloqué par l'antivirus", "Ne contient jamais de pièce jointe"],
        explanation: "Le spear phishing vise une personne identifiée (rôle, nom, contexte) pour gagner en crédibilité. Il déjoue souvent les filtres génériques." },
      en: { question: "“Spear phishing” differs from mass phishing because it:",
        options: ["Only uses SMS", "Targets a specific person with a tailored message", "Is always blocked by antivirus", "Never contains an attachment"],
        explanation: "Spear phishing targets an identified person (role, name, context) to gain credibility. It often bypasses generic filters." }
    }
  },

  // --------------------------------------------------------------- PASSWORDS
  {
    id: "pw1", theme: "passwords", complexity: 1, type: "single", correct: [2],
    i18n: {
      fr: { question: "Quel mot de passe est le plus robuste ?",
        options: ["Prénom2024", "azerty123", "Une phrase de passe longue et unique", "Le nom de votre animal"],
        explanation: "Une phrase de passe longue (plusieurs mots), unique par service, est bien plus résistante qu'un mot court ou un terme personnel." },
      en: { question: "Which password is the strongest?",
        options: ["Firstname2024", "qwerty123", "A long, unique passphrase", "Your pet's name"],
        explanation: "A long passphrase (several words), unique per service, is far stronger than a short word or a personal term." }
    }
  },
  {
    id: "pw2", theme: "passwords", complexity: 1, type: "truefalse", correct: [1],
    i18n: {
      fr: { question: "Réutiliser le même mot de passe sur plusieurs sites est acceptable s'il est compliqué.", options: ["Vrai", "Faux"],
        explanation: "Faux. Si un site est compromis, tous vos comptes partageant ce mot de passe le sont aussi (credential stuffing). Un mot de passe par service." },
      en: { question: "Reusing the same password across sites is fine as long as it's complex.", options: ["True", "False"],
        explanation: "False. If one site is breached, every account sharing that password is exposed (credential stuffing). One password per service." }
    }
  },
  {
    id: "pw3", theme: "passwords", complexity: 2, type: "single", correct: [1],
    i18n: {
      fr: { question: "À quoi sert l'authentification à deux facteurs (2FA/MFA) ?",
        options: ["À remplacer le mot de passe", "À ajouter une preuve d'identité en plus du mot de passe", "À accélérer la connexion", "À partager son compte"],
        explanation: "La MFA ajoute un second facteur (code, application, clé) : même si le mot de passe fuite, l'accès reste protégé." },
      en: { question: "What is the purpose of two-factor authentication (2FA/MFA)?",
        options: ["To replace the password", "To add a proof of identity on top of the password", "To speed up login", "To share your account"],
        explanation: "MFA adds a second factor (code, app, key): even if the password leaks, access stays protected." }
    }
  },
  {
    id: "pw4", theme: "passwords", complexity: 3, type: "single", correct: [2],
    i18n: {
      fr: { question: "Quelle pratique est recommandée pour gérer de nombreux mots de passe forts ?",
        options: ["Les noter sur un post-it", "Les enregistrer dans un fichier nommé « motsdepasse »", "Utiliser un gestionnaire de mots de passe", "Utiliser le même partout"],
        explanation: "Un gestionnaire de mots de passe génère et stocke des mots de passe uniques et forts, protégés par un mot de passe maître et idéalement la MFA." },
      en: { question: "Which practice is recommended to manage many strong passwords?",
        options: ["Write them on a sticky note", "Save them in a file named “passwords”", "Use a password manager", "Use the same one everywhere"],
        explanation: "A password manager generates and stores unique, strong passwords, protected by a master password and ideally MFA." }
    }
  },

  // ------------------------------------------------------- SOCIAL ENGINEERING
  {
    id: "se1", theme: "social_engineering", complexity: 1, type: "single", correct: [2],
    i18n: {
      fr: { question: "Une personne au téléphone se dit du « support informatique » et demande votre mot de passe. Que faites-vous ?",
        options: ["Vous le donnez pour gagner du temps", "Vous le donnez si elle connaît votre nom", "Vous refusez : un service IT ne demande jamais le mot de passe", "Vous le notez et l'envoyez par e-mail"],
        explanation: "Un service informatique légitime ne demande jamais votre mot de passe. Raccrochez et rappelez le support via un canal officiel." },
      en: { question: "Someone on the phone claims to be from “IT support” and asks for your password. What do you do?",
        options: ["Give it to save time", "Give it if they know your name", "Refuse: IT never asks for your password", "Write it down and e-mail it"],
        explanation: "Legitimate IT never asks for your password. Hang up and call support back through an official channel." }
    }
  },
  {
    id: "se2", theme: "social_engineering", complexity: 2, type: "single", correct: [1],
    i18n: {
      fr: { question: "Qu'est-ce que le « talonnage » (tailgating) ?",
        options: ["Suivre une mise à jour logicielle", "Entrer dans un local sécurisé en suivant une personne badgée", "Surveiller son écran", "Trier ses e-mails"],
        explanation: "Le tailgating consiste à franchir un accès sécurisé en profitant du passage d'une personne autorisée. Ne laissez pas entrer d'inconnu derrière vous." },
      en: { question: "What is “tailgating”?",
        options: ["Following a software update", "Entering a secure area behind a badged person", "Watching your screen", "Sorting your e-mails"],
        explanation: "Tailgating means slipping through a secure access behind an authorized person. Don't let strangers follow you in." }
    }
  },
  {
    id: "se3", theme: "social_engineering", complexity: 3, type: "multiple", correct: [0, 2],
    i18n: {
      fr: { question: "Quelles informations, partagées publiquement, facilitent une attaque d'ingénierie sociale ? (plusieurs réponses)",
        options: ["Organigramme et rôles détaillés", "La météo de votre ville", "Vos déplacements et absences annoncés en ligne", "La couleur de votre bureau"],
        explanation: "Rôles internes et absences renseignent l'attaquant (qui contacter, quand frapper). Limitez ce que vous exposez publiquement." },
      en: { question: "Which publicly shared information helps a social-engineering attack? (multiple answers)",
        options: ["Org chart and detailed roles", "Your city's weather", "Your trips and absences announced online", "Your office wall color"],
        explanation: "Internal roles and absences inform the attacker (who to contact, when to strike). Limit what you expose publicly." }
    }
  },

  // -------------------------------------------------------- DATA PROTECTION
  {
    id: "dp1", theme: "data_protection", complexity: 1, type: "single", correct: [1],
    i18n: {
      fr: { question: "Que sont des « données à caractère personnel » ?",
        options: ["Uniquement les mots de passe", "Toute information identifiant une personne (nom, e-mail, IP…)", "Seulement les données médicales", "Les documents publics"],
        explanation: "Une donnée personnelle est toute information se rapportant à une personne identifiée ou identifiable : nom, e-mail, téléphone, adresse IP, etc." },
      en: { question: "What is “personal data”?",
        options: ["Only passwords", "Any information identifying a person (name, e-mail, IP…)", "Only medical data", "Public documents"],
        explanation: "Personal data is any information relating to an identified or identifiable person: name, e-mail, phone, IP address, etc." }
    }
  },
  {
    id: "dp2", theme: "data_protection", complexity: 2, type: "single", correct: [2],
    i18n: {
      fr: { question: "Vous devez envoyer un fichier contenant des données sensibles à un partenaire. Quel est le bon réflexe ?",
        options: ["L'envoyer en clair par e-mail", "Le publier sur un cloud public", "Le chiffrer et partager le mot de passe par un autre canal", "L'imprimer et le laisser à l'accueil"],
        explanation: "Le chiffrement protège la confidentialité en cas d'interception. Le mot de passe se transmet par un canal distinct (ex. téléphone)." },
      en: { question: "You must send a file with sensitive data to a partner. What is the right reflex?",
        options: ["Send it in clear text by e-mail", "Post it on a public cloud", "Encrypt it and share the password via another channel", "Print it and leave it at reception"],
        explanation: "Encryption protects confidentiality if intercepted. Send the password through a separate channel (e.g. phone)." }
    }
  },
  {
    id: "dp3", theme: "data_protection", complexity: 3, type: "single", correct: [0],
    i18n: {
      fr: { question: "En cas de violation de données personnelles, le RGPD impose en principe d'alerter l'autorité (ex. CNIL) sous :",
        options: ["72 heures", "30 jours", "1 an", "Aucune obligation"],
        explanation: "Le RGPD prévoit une notification à l'autorité de contrôle dans les 72 heures après la découverte d'une violation, sauf risque négligeable." },
      en: { question: "In case of a personal data breach, the GDPR generally requires notifying the authority within:",
        options: ["72 hours", "30 days", "1 year", "No obligation"],
        explanation: "The GDPR requires notifying the supervisory authority within 72 hours of becoming aware of a breach, unless the risk is negligible." }
    }
  },

  // ------------------------------------------------------------------ MALWARE
  {
    id: "mw1", theme: "malware", complexity: 1, type: "single", correct: [2],
    i18n: {
      fr: { question: "Vous trouvez une clé USB inconnue sur le parking. Que faites-vous ?",
        options: ["Vous la branchez pour voir ce qu'elle contient", "Vous la branchez sur le poste d'un collègue", "Vous ne la branchez pas et la remettez à l'IT/sécurité", "Vous la ramenez chez vous"],
        explanation: "Une clé « perdue » est un appât courant pour diffuser un malware. Ne la branchez jamais ; confiez-la au service informatique." },
      en: { question: "You find an unknown USB stick in the car park. What do you do?",
        options: ["Plug it in to see what's on it", "Plug it into a colleague's machine", "Don't plug it in and hand it to IT/security", "Take it home"],
        explanation: "A “lost” USB stick is a common bait to spread malware. Never plug it in; hand it to IT." }
    }
  },
  {
    id: "mw2", theme: "malware", complexity: 2, type: "single", correct: [1],
    i18n: {
      fr: { question: "Qu'est-ce qu'un rançongiciel (ransomware) ?",
        options: ["Un logiciel qui accélère le PC", "Un programme qui chiffre vos fichiers et exige une rançon", "Une mise à jour de sécurité", "Un antivirus gratuit"],
        explanation: "Le ransomware chiffre les données et réclame un paiement. La meilleure parade : sauvegardes régulières, hors ligne et testées." },
      en: { question: "What is ransomware?",
        options: ["Software that speeds up the PC", "A program that encrypts your files and demands a ransom", "A security update", "A free antivirus"],
        explanation: "Ransomware encrypts data and demands payment. The best defense: regular, offline, tested backups." }
    }
  },
  {
    id: "mw3", theme: "malware", complexity: 2, type: "truefalse", correct: [0],
    i18n: {
      fr: { question: "Maintenir ses logiciels et son système à jour réduit le risque d'infection.", options: ["Vrai", "Faux"],
        explanation: "Vrai. Les mises à jour corrigent des failles exploitées par les malwares. Installez-les rapidement." },
      en: { question: "Keeping software and your system up to date reduces the risk of infection.", options: ["True", "False"],
        explanation: "True. Updates fix vulnerabilities exploited by malware. Install them promptly." }
    }
  },
  {
    id: "mw4", theme: "malware", complexity: 3, type: "single", correct: [2],
    i18n: {
      fr: { question: "Votre poste se comporte anormalement (fichiers renommés, écran de rançon). Quelle est la première action ?",
        options: ["Payer immédiatement", "Éteindre puis rallumer plusieurs fois", "Isoler le poste du réseau et alerter l'IT", "Continuer à travailler"],
        explanation: "Isoler le poste (débrancher le réseau/Wi-Fi) limite la propagation. Alertez immédiatement l'équipe sécurité ; ne payez pas." },
      en: { question: "Your machine behaves abnormally (renamed files, ransom screen). What is the first action?",
        options: ["Pay immediately", "Reboot it several times", "Disconnect the machine from the network and alert IT", "Keep working"],
        explanation: "Isolating the machine (unplug network/Wi-Fi) limits spread. Alert the security team immediately; don't pay." }
    }
  },

  // -------------------------------------------------------------- REMOTE WORK
  {
    id: "rw1", theme: "remote_work", complexity: 1, type: "single", correct: [1],
    i18n: {
      fr: { question: "En télétravail dans un lieu public, comment vous connecter à l'intranet de l'entreprise ?",
        options: ["Via le Wi-Fi public, directement", "Via le VPN de l'entreprise", "En partageant l'écran à voix haute", "Sans verrouiller la session"],
        explanation: "Le VPN chiffre votre trafic sur un réseau non maîtrisé. Évitez les actions sensibles sur Wi-Fi public sans VPN." },
      en: { question: "Working remotely in a public place, how should you connect to the company intranet?",
        options: ["Over public Wi-Fi, directly", "Through the company VPN", "By sharing your screen out loud", "Without locking your session"],
        explanation: "A VPN encrypts your traffic on an untrusted network. Avoid sensitive actions on public Wi-Fi without a VPN." }
    }
  },
  {
    id: "rw2", theme: "remote_work", complexity: 1, type: "truefalse", correct: [0],
    i18n: {
      fr: { question: "Verrouiller sa session dès qu'on s'éloigne de son poste est une bonne pratique.", options: ["Vrai", "Faux"],
        explanation: "Vrai. Verrouiller (Windows+L, ou raccourci équivalent) empêche tout accès non autorisé en votre absence." },
      en: { question: "Locking your session whenever you step away from your desk is good practice.", options: ["True", "False"],
        explanation: "True. Locking (Win+L or equivalent) prevents unauthorized access while you're away." }
    }
  },
  {
    id: "rw3", theme: "remote_work", complexity: 2, type: "single", correct: [2],
    i18n: {
      fr: { question: "Sur un écran dans un train, quel risque devez-vous éviter ?",
        options: ["La luminosité trop forte", "Le manque de batterie", "Le « shoulder surfing » (regard indiscret)", "Le mode sombre"],
        explanation: "Dans les lieux publics, un voisin peut lire des informations confidentielles. Un filtre de confidentialité et de la vigilance limitent ce risque." },
      en: { question: "On a screen in a train, which risk should you avoid?",
        options: ["Too much brightness", "Low battery", "“Shoulder surfing” (prying eyes)", "Dark mode"],
        explanation: "In public, a neighbor can read confidential information. A privacy filter and vigilance reduce this risk." }
    }
  }
];
