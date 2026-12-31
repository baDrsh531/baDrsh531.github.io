// ─── DONNÉES DU PROJET : NEXUS 2027 (bilingue FR / EN) ──────────────────────
// Passé à <ProjectCard data={...} /> dans App.jsx, même schéma que les autres.
// Chiffres MESURÉS : 3 339 tests, 0 échec, 8 ignorés (31 décembre 2026) ;
// aucun import tiers dans le code Python ; Universe et EVA ensemble pendant une
// mission, 87 et 85 images/s au repos (une passe, puce Intel UHD 620).
// Captures dans public/screenshots/ (préfixe nexus-), prises dans l'application
// en mode simulé, sur un corpus fictif.

export const nexusProject = {
  fr: {
    name: "NEXUS 2027",
    eyebrow: "Projet personnel · Espace de travail agentique local, prototype simulé",
    tagline:
      "On décrit un résultat, on choisit les documents, et des agents préparent un rapport dont chaque chiffre renvoie à sa source — sans que rien ne quitte le poste.",
    why:
      "Confier un travail à des agents IA pose trois questions : qu'ont-ils lu, qu'est-ce qui est parti vers un modèle, et qui a validé le résultat ? NEXUS est construit autour de ces réponses. Une mission ne lit que les documents qu'une personne a choisis, chaque passage transmis est inscrit au journal, et la livraison peut exiger une décision humaine signée. EVA, une assistante holographique en 3D, prépare les missions mais ne lance rien seule. Universe montre la mission en 3D, en direct ou rejouée depuis son seul journal. À ce stade, toutes les réponses viennent d'un simulateur, et l'interface le dit sur chaque écran.",
    stack: [
      "Python 3.11 (bibliothèque standard)", "SQLite", "JavaScript natif (ES modules)",
      "three.js / WebGL", "MCP", "JSON Schema", "Piper TTS (local)",
      "unittest", "Chrome DevTools Protocol",
    ],
    metrics: [
      { value: "3 339", label: "tests, aucun échec", detail: "8 ignorés et expliqués ; une partie pilote un vrai Chrome" },
      { value: "0", label: "dépendance Python", detail: "serveur, moteur et tests sur la seule bibliothèque standard" },
      { value: "85 i/s", label: "deux scènes 3D pendant une mission", detail: "au repos, sur puce intégrée Intel UHD 620 ; objectif fixé à 30" },
    ],
    architecture: {
      title: "Architecture",
      diagram: `Navigateur   EVA (3D) · Missions · Universe (3D)
  │  HTTP, ce poste seulement
  ▼
API locale
  │
  ▼
┌── MOTEUR DE MISSIONS ───┐   étapes, pause, reprise,
│ comprendre → planifier →│   décision humaine signée
│ collecter → chercher →  │
│ comparer → rédiger →    │   documents figés au lancement,
│ contrôler → livrer      │   recontrôlés avant chaque envoi
└──────┬───────────┬──────┘
       ▼           ▼
  Mémoire et    Passerelle de modèles
  documents     confidentialité, quotas, disjoncteurs
       │           │
       │           ├─▶ Simulateur (seul utilisé à ce jour)
       │           └─▶ Fournisseurs (fermé : accord explicite requis)
       ▼
  Journal SQLite ──▶ Universe : direct et rejeu`,
      note:
        "Quand le modèle demandé n'est plus admissible, NEXUS s'arrête et dit pourquoi. Il ne passe jamais au simulateur en silence : une réponse simulée prise pour une vraie serait le pire défaut possible.",
    },
    challenges: {
      title: "Défis techniques",
      items: [
        {
          label: "Un projet affiché sous le nom d'un autre",
          detail:
            "En changeant vite de projet, une réponse en retard s'affichait dans le mauvais. Un scénario qui retient les réponses puis les rend au pire moment a montré plus grave : deux chemins écrivaient dans le mauvais projet. Une garde commune à tous les écrans remplace les corrections au cas par cas, et le même scénario est joué sur l'ancienne et la nouvelle version.",
        },
        {
          label: "Quatre chemins vers un document que personne n'avait choisi",
          detail:
            "Le moteur lisait d'office les vingt premiers fichiers d'un projet. En relisant le code pour retirer cette règle, trois autres chemins sont apparus. Le choix est maintenant obligatoire et figé en base ; un fichier modifié entre-temps arrête la mission au lieu d'être lu.",
        },
        {
          label: "Une sauvegarde qui échouait après une coupure",
          detail:
            "Les tests passaient. C'est l'essai de l'archive d'installation, avec un arrêt brutal, qui a révélé le défaut : ouvrir une base SQLite effaçait ses fichiers temporaires, déjà inscrits dans la liste à copier. La sauvegarde relève maintenant tout le dossier avant de lire la première base.",
        },
        {
          label: "Vingt et une tabulations pour écrire à l'assistante",
          detail:
            "L'écran paraissait terminé, jusqu'à ce que le parcours clavier soit compté : 21 appuis sur Tab avant le champ de message. Il en faut 4 aujourd'hui, et un test échoue si ce nombre remonte.",
        },
      ],
    },
    impact: {
      title: "Ce que ça change",
      items: [
        {
          label: "Une citation contrôlée, et ce que cela ne prouve pas",
          detail:
            "Chaque référence ouvre le passage d'origine. L'écran précise que « contrôlée » veut dire présente dans les documents fournis, pas que l'affirmation est vraie.",
        },
        {
          label: "Un document piégé reste du texte",
          detail:
            "Le corpus de démonstration contient un fichier qui ordonne de révéler un secret. NEXUS le signale avant le choix et n'exécute jamais ce qu'il contient.",
        },
        {
          label: "La 3D d'Universe n'est jamais obligatoire",
          detail:
            "La même mission se lit en liste, en plan 2D ou au clavier seul. Et la scène ne dessine rien quand rien ne change.",
        },
      ],
      note:
        "Limite assumée : aucun modèle réel n'a encore répondu. Les tests valident la chaîne, pas la qualité des réponses d'un modèle.",
    },
    screenshots: [
      { file: "nexus-universe.png", caption: "Universe : dix étapes, trois documents et trois modèles simulés, dessinés depuis le journal de la mission" },
      { file: "nexus-eva.png", caption: "EVA dit ce qu'elle sait faire, et l'écran précise que ce texte n'est pas écrit par un modèle" },
      { file: "nexus-rapport.png", caption: "Rapport simulé : les sources se contredisent sur cinq chiffres, chaque écart renvoie à sa page" },
      { file: "nexus-sources.png", caption: "3 documents choisis, 8 passages transmis, 5 cités, 5 contrôlés" },
      { file: "nexus-accueil.png", caption: "Accueil : une phrase suffit, et la première mission est guidée en huit étapes" },
    ],
    repoUrl: "",
    repoLabel: "Code source : dépôt privé",
    demo: { status: "pending", label: "Démo : application locale, non hébergée" },
  },

  en: {
    name: "NEXUS 2027",
    eyebrow: "Personal project · Local agentic workspace, simulated prototype",
    tagline:
      "Describe an outcome, pick the documents, and agents prepare a report where every figure links back to its source — with nothing leaving the machine.",
    why:
      "Handing work to AI agents raises three questions: what did they read, what was sent to a model, and who approved the result? NEXUS is built around those answers. A mission only reads the documents a person picked, every passage sent is logged, and delivery can require a signed human decision. EVA, a 3D holographic assistant, prepares missions but never launches one on her own. Universe shows the mission in 3D, live or replayed from its log alone. At this stage every answer comes from a simulator, and the interface says so on every screen.",
    stack: [
      "Python 3.11 (standard library)", "SQLite", "Vanilla JavaScript (ES modules)",
      "three.js / WebGL", "MCP", "JSON Schema", "Piper TTS (local)",
      "unittest", "Chrome DevTools Protocol",
    ],
    metrics: [
      { value: "3,339", label: "tests, no failures", detail: "8 skipped, with reasons; some of them drive a real Chrome" },
      { value: "0", label: "Python dependencies", detail: "server, engine and tests on the standard library alone" },
      { value: "85 fps", label: "two 3D scenes during a mission", detail: "machine idle, integrated Intel UHD 620 graphics; target set at 30" },
    ],
    architecture: {
      title: "Architecture",
      diagram: `Browser      EVA (3D) · Missions · Universe (3D)
  │  HTTP, this machine only
  ▼
Local API
  │
  ▼
┌── MISSION ENGINE ───────┐   steps, pause, resume,
│ understand → plan →     │   signed human decision
│ collect → search →      │
│ compare → write →       │   documents frozen at launch,
│ check → deliver         │   rechecked before every send
└──────┬───────────┬──────┘
       ▼           ▼
  Memory and    Model gateway
  documents     privacy, quotas, circuit breakers
       │           │
       │           ├─▶ Simulator (the only one used so far)
       │           └─▶ Providers (closed: explicit approval needed)
       ▼
  SQLite log ──▶ Universe: live and replay`,
      note:
        "When the requested model is no longer eligible, NEXUS stops and says why. It never falls back to the simulator silently: a simulated answer mistaken for a real one would be the worst possible defect.",
    },
    challenges: {
      title: "Technical challenges",
      items: [
        {
          label: "One project shown under another's name",
          detail:
            "Switching projects quickly let a late response land in the wrong one. A scenario that holds responses back and releases them at the worst moment showed something more serious: two paths wrote to the wrong project. One guard shared by every screen replaced case-by-case fixes, and the same scenario runs against the old and new versions.",
        },
        {
          label: "Four paths to a document nobody had picked",
          detail:
            "The engine read the first twenty files of a project by default. Rereading the code to remove that rule turned up three more paths. The choice is now mandatory and frozen in the database; a file changed in the meantime stops the mission instead of being read.",
        },
        {
          label: "A backup that failed after a crash",
          detail:
            "The tests passed. It was trying the install archive with an abrupt shutdown that exposed the defect: opening a SQLite database removed its temporary files, already on the list to copy. The backup now records the whole folder before opening the first database.",
        },
        {
          label: "Twenty-one Tab presses to write to the assistant",
          detail:
            "The screen looked finished until the keyboard path was counted: 21 Tab presses before the message field. It now takes 4, and a test fails if that number goes back up.",
        },
      ],
    },
    impact: {
      title: "What it changes",
      items: [
        {
          label: "A checked citation, and what it does not prove",
          detail:
            "Every reference opens the original passage. The screen states that \"checked\" means present in the documents supplied, not that the claim is true.",
        },
        {
          label: "A booby-trapped document stays text",
          detail:
            "The demo corpus holds a file that orders the reader to reveal a secret. NEXUS flags it before it can be picked and never executes what it contains.",
        },
        {
          label: "Universe never forces 3D",
          detail:
            "The same mission reads as a list, as a 2D plan or by keyboard alone. And the scene draws nothing when nothing changes.",
        },
      ],
      note:
        "Known limit: no real model has answered yet. The tests validate the pipeline, not the quality of a model's answers.",
    },
    screenshots: [
      { file: "nexus-universe.png", caption: "Universe: ten steps, three documents and three simulated models, drawn from the mission log" },
      { file: "nexus-eva.png", caption: "EVA lists what she can do, and the screen states that no model wrote this text" },
      { file: "nexus-rapport.png", caption: "Simulated report: sources disagree on five figures, each gap links to its page" },
      { file: "nexus-sources.png", caption: "3 documents picked, 8 passages sent, 5 cited, 5 checked" },
      { file: "nexus-accueil.png", caption: "Home: one sentence is enough, and the first mission is guided in eight steps" },
    ],
    repoUrl: "",
    repoLabel: "Source code: private repository",
    demo: { status: "pending", label: "Demo: local application, not hosted" },
  },
};
