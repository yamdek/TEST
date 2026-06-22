# Générateur d'application de sensibilisation cyber

Outil **100 % navigateur, sans serveur** pour produire des questionnaires de
sensibilisation à la cybersécurité **personnalisés par client**, exportables en
un **unique fichier HTML autonome** que l'on copie directement sur l'intranet du
client.

## Principe

```
┌──────────────────────┐        ┌───────────────────────────┐
│  index.html (admin)  │  ───►  │  fichier .html autonome    │
│  paramétrage + aperçu│ export │  (à déposer sur l'intranet)│
└──────────────────────┘        └───────────────────────────┘
```

L'interface d'admin ne fait que **générer** le fichier final : aucune donnée
n'est envoyée nulle part, tout se passe dans le navigateur.

## Utilisation

1. Ouvrez **`index.html`** dans un navigateur récent.
   - Double-clic suffisant (aucun serveur requis).
2. Dans le panneau de gauche, paramétrez le projet :
   - **Client & identité** : nom, logo (intégré en base64 dans l'export).
   - **Thème graphique** : couleurs (presets ou personnalisées), police.
   - **Langues** : cochez les langues du projet et la langue par défaut.
   - **Thèmes & questions** : choisissez les thèmes, le nombre de questions et
     le niveau de complexité (facile / intermédiaire / avancé) par thème.
   - **Options du quiz** : feedback par question, écran de résultats,
     attestation imprimable, export CSV, mélange des questions, seuil de réussite.
3. L'**aperçu en direct** (panneau de droite) reflète chaque réglage.
4. Cliquez sur **⬇️ Exporter le fichier HTML** : un fichier
   `sensibilisation-<client>.html` est téléchargé.
5. Déposez ce fichier sur l'intranet du client. Il fonctionne seul, hors ligne.

## Fonctionnalités du quiz exporté

- Multilingue avec sélecteur de langue (repli sur la langue par défaut si une
  traduction manque).
- Questions à choix unique, choix multiple et vrai/faux.
- Feedback + explication par question (optionnel).
- Écran de résultats avec score global et détail par thème (optionnel).
- Attestation imprimable (nom du participant, score, date) — optionnel.
- Export CSV des réponses du participant (optionnel).

> Note : l'export étant un fichier statique, le suivi est **côté participant**
> (CSV / attestation). Une remontée centralisée des résultats nécessiterait un
> backend — voir « Évolutions ».

## Structure du projet

| Fichier / dossier      | Rôle                                                        |
|------------------------|-------------------------------------------------------------|
| `index.html`           | Interface d'admin **+** gabarit du quiz autonome (inline).  |
| `admin/admin.css`      | Styles de l'interface d'admin.                              |
| `admin/admin.js`       | Logique : formulaire, aperçu, génération et export du HTML. |
| `admin/i18n.js`        | Langues supportées et libellés de l'habillage du quiz.      |
| `data/questions.js`    | Banque de questions (thèmes, complexité, traductions).      |

## Ajouter / modifier du contenu

- **Questions** : éditez `data/questions.js`. Chaque question porte un `theme`,
  une `complexity` (1–3), un `type` (`single` / `multiple` / `truefalse`),
  les indices `correct`, et un bloc `i18n` par langue.
- **Langues** : ajoutez une entrée dans `SUPPORTED_LANGUAGES` (`admin/i18n.js`),
  le bloc correspondant dans `QUIZ_UI`, et idéalement les traductions des
  questions. Les langues sans traduction de contenu retombent sur la langue par
  défaut.
- **Thèmes** : ajoutez une entrée dans `THEMES` (`data/questions.js`).

> Couverture actuelle du contenu : **FR + EN** complet sur 6 thèmes. Les
> habillages d'interface du quiz existent en FR/EN/ES/DE/IT/ZH ; les traductions
> de questions dans les autres langues sont à compléter (repli automatique en
> attendant).

## Évolutions possibles

- Compléter les traductions des questions (ES/DE/IT/ZH…).
- Éditeur de questions directement dans l'admin.
- Sauvegarde/chargement d'un projet (export/import JSON de configuration).
- Option de remontée centralisée des résultats (nécessite un backend).
