// ─── DONNÉES DU PROJET : Recrutement.IA (bilingue FR / EN) ──────────────────
// Passé à <ProjectCard data={...} /> dans App.jsx. Même schéma que l'objet
// `project` par défaut de ProjectCard.jsx — on ne touche pas au composant.
// Sélection volontaire : 4 défis, 4 résultats, 6 captures. Le texte retiré reste
// dans l'historique git de ce fichier.
// Chiffres MESURÉS le 2026-07-31 : suite de tests exécutée (667 tests, 84 % de
// couverture), harnais d'évaluation du classement (nDCG@5 0,995 sur 30 cas
// annotés) et audit de biais par contrefactuels (ratio d'impact 0,868 → 1,000).
// Captures dans public/screenshots/ (préfixe recruitment-).

export const recruitmentProject = {
  fr: {
    name: "Recrutement.IA",
    eyebrow: "Projet personnel · Django + modèles auto-hébergés",
    tagline:
      "Aider un recruteur à trier des candidatures sans jamais lui demander de croire une note qu'il ne peut pas vérifier.",
    why:
      "Trier des CV avec un modèle de langage est facile ; obtenir un résultat qu'on puisse défendre l'est beaucoup moins — la note change d'une exécution à l'autre, et rien ne dit d'où elle vient. Ici le score est calculé par un moteur déterministe à partir de poids explicites, le modèle se contente de le commenter, et aucune donnée extraite d'un CV n'est retenue sans une citation retrouvée mot pour mot dans le document. La qualité du classement et l'effet des attributs identitaires sont mesurés sur des jeux annotés puis verrouillés en intégration continue : le tri de candidatures étant un système d'IA à haut risque au sens de l'AI Act, la supervision humaine n'est pas une intention mais un comportement — écarter un candidat demande un motif écrit, un compte non habilité se voit refuser l'action et le refus est journalisé, et chaque dossier porte une échéance de conservation qu'une purge quotidienne fait respecter.",
    stack: ["Python 3.11", "Django 5", "DRF", "Celery", "PyMuPDF", "python-docx", "pytest", "llama.cpp", "Qwen3.6-35B · Qwen3-VL", "SVG sans dépendance", "GitHub Actions"],
    metrics: [
      { value: "949", label: "tests automatisés", detail: "88 % de couverture, exécutés en intégration continue" },
      { value: "0,995", label: "nDCG@5 du classement", detail: "sur 30 cas annotés à la main, 132 candidats, non-régression verrouillée" },
      { value: "1,000", label: "ratio d'impact après atténuation", detail: "0,868 avant — règle dite des quatre cinquièmes" },
    ],
    architecture: {
      title: "Architecture",
      diagram: `CV  PDF · DOCX
  │
  ▼
Extraction            texte + position de chaque mot
  │                   PyMuPDF · python-docx
  ▼
Diagnostic            scanné ?  multi-colonnes ?
  │
  ├── texte natif ───────▶  Qwen3.6-35B
  └── scanné / colonnes ─▶  Qwen3-VL-8B
                │
                ▼
      Sortie JSON contrainte par schéma
                │
                ▼
      Ancrage des preuves      page + coordonnées
                │
                ▼
        Profil structuré
                │
                ▼
  ┌─── MOTEUR DE SCORE ────┐   déterministe
  │ ontologie dirigée      │   aucun appel modèle
  │ poids par offre        │   ~100 ms
  │ facteur de recevabilité│
  └───────────┬────────────┘
              │
    ┌─────────┴──────────┐
    ▼                    ▼
Classement          Qwen3.6-35B
+ écarts            analyse rédigée
                    commente le score,
                    ne le produit pas`,
      note:
        "Le modèle de langage n'intervient qu'aux deux extrémités : lire le document, puis commenter un chiffre déjà calculé. Il ne voit jamais le CV brut au moment de l'analyse, et n'attribue aucune note.",
    },

    challenges: {
      title: "Défis techniques",
      items: [
        { label: "Rapprochement sémantique mesuré, puis débranché", detail: "Le modèle d'embeddings notait « Kubernetes / Boulangerie » au-dessus de « Symfony / Laravel ». Couche désactivée par défaut, mesure laissée reproductible." },
        { label: "Un seuil parfait qu'il ne fallait effectivement pas croire", detail: "Sur sept cas annotés, le balayage donnait 100 % de précision et de rappel à 85 % — mais sur une marge d'un seul point, et le README avertissait de ne pas y croire. En portant le jeu à trente cas et 132 profils, la séparation parfaite disparaît : le seuil optimal descend à 73 % et retient encore quinze profils à tort. Le moteur n'a pas changé ; le jeu est devenu assez grand pour montrer ce qu'il faisait déjà." },
        { label: "Un agent qui ne peut pas décider", detail: "L'agent prépare un dossier, rédige l'analyse et propose une suite ; il ne fait avancer aucune candidature. La limite n'est pas une consigne dans un prompt mais une propriété du compte : son rôle est absent de la liste des comptes habilités, et un appel direct à la fonction de décision serait refusé puis journalisé. Le compte est créé inactif, sans mot de passe utilisable." },
        { label: "Un retrait de consentement qui pouvait ne pas prendre effet", detail: "Deux enregistrements posés dans le même tic d'horloge — environ 15 ms sous Windows — ne se départageaient pas, la clé primaire étant un UUID. Un retrait posé juste après un accord pouvait donc rester sans effet, et le système aurait écrit à quelqu'un qui venait de demander le contraire. À date égale, le refus l'emporte désormais. Un tirage de la suite en ordre aléatoire l'a révélé, pas une relecture." },
      ],
    },

    impact: {
      title: "Ce que ça change",
      items: [
        { label: "Score en 100 ms, reproductible", detail: "Calculé sans aucun appel modèle : deux exécutions donnent le même chiffre, et chaque composante est inspectable." },
        { label: "Biais de localisation neutralisé", detail: "Ratio d'impact ramené de 0,868 à 1,000 par le screening à l'aveugle, mesuré avant et après sur 396 comparaisons de rang." },
        { label: "La supervision mesurée, pas supposée", detail: "Qu'un agent ne puisse pas décider se démontre en lisant le code ; que la supervision soit effective se mesure. Le taux de contradiction, sur 27 décisions : 26 % au total, mais 36 % sur les rejets proposés contre 15 % sur les mises en entretien. C'est la ventilation qui porte le résultat — la supervision se relâche là où elle engage le moins." },
        { label: "Un CV arabe devient lisible", detail: "Un PDF arabe stocke des formes de présentation, pas les lettres de base : « سارة » écrit dans le CV ressort en « ﺱﺍﺭﺓ ». Sans normalisation, 2 champs sur 8 sont retrouvés ; avec, 7 sur 8." },
      ],
      note:
        "Chiffres relevés sur les jeux de test du dépôt, reproductibles par les commandes du README. Le gain de temps de présélection en conditions réelles n'a pas été mesuré : il n'est donc pas revendiqué.",
    },

    screenshots: [
      { file: "recruitment-ranking.png", caption: "Classement d'une offre, avec le seuil de coupe mesuré — la ligne marque, elle n'écarte pas" },
      { file: "recruitment-candidate.png", caption: "Profil extrait du CV : chaque donnée cite le passage qui la justifie" },
      { file: "recruitment-threshold.png", caption: "Un seuil parfait à 85 % sur sept cas annotés — et l'écran prévient de s'en méfier" },
      { file: "recruitment-bias.png", caption: "Audit de biais par contrefactuels : effet mesuré de chaque attribut identitaire" },
      { file: "recruitment-agent.png", caption: "Un agent qui prépare et propose : 26 % de propositions contredites, 36 % sur les rejets contre 15 % sur les entretiens" },
      { file: "recruitment-arabic.png", caption: "CV arabe généré pour mesurer l'extraction : 2 champs sur 8 sans normalisation, 7 avec" },
    ],
    repoUrl: "https://github.com/baDrsh531/ai-recruitment-assistant",
    demo: { status: "pending", label: "Démo : code prêt, déploiement en attente" },
  },

  en: {
    name: "Recrutement.IA",
    eyebrow: "Personal project · Django + self-hosted models",
    tagline:
      "Helping a recruiter shortlist applications without ever asking them to trust a score they cannot check.",
    why:
      "Ranking CVs with a language model is easy; getting a result you can defend is much harder — the score shifts between runs, and nothing says where it came from. Here the score is computed by a deterministic engine from explicit weights, the model only comments on it, and no data extracted from a CV is kept without a quote found verbatim in the document. Ranking quality and the effect of identity attributes are measured on annotated datasets and locked in continuous integration: since CV screening is a high-risk AI system under the EU AI Act, human oversight is a behaviour rather than an intention — rejecting a candidate requires a written reason, an account without the right is refused the action and the refusal is logged, and every file carries a retention deadline that a daily purge enforces.",
    stack: ["Python 3.11", "Django 5", "DRF", "Celery", "PyMuPDF", "python-docx", "pytest", "llama.cpp", "Qwen3.6-35B · Qwen3-VL", "Dependency-free SVG", "GitHub Actions"],
    metrics: [
      { value: "949", label: "automated tests", detail: "88% coverage, run in continuous integration" },
      { value: "0.995", label: "ranking nDCG@5", detail: "across 30 hand-annotated cases, 132 candidates, regression-locked" },
      { value: "1.000", label: "impact ratio after mitigation", detail: "0.868 before — the four-fifths rule" },
    ],
    architecture: {
      title: "Architecture",
      diagram: `CV  PDF · DOCX
  │
  ▼
Extraction            text + position of every word
  │                   PyMuPDF · python-docx
  ▼
Layout check          scanned ?  multi-column ?
  │
  ├── native text ───────▶  Qwen3.6-35B
  └── scanned / columns ─▶  Qwen3-VL-8B
                │
                ▼
      Schema-constrained JSON output
                │
                ▼
      Evidence anchoring       page + coordinates
                │
                ▼
        Structured profile
                │
                ▼
  ┌─── SCORING ENGINE ─────┐   deterministic
  │ directed ontology      │   no model call
  │ per-role weights       │   ~100 ms
  │ admissibility factor   │
  └───────────┬────────────┘
              │
    ┌─────────┴──────────┐
    ▼                    ▼
Shortlist           Qwen3.6-35B
+ skill gaps        written analysis
                    comments the score,
                    never produces it`,
      note:
        "The language model only steps in at the two ends: reading the document, then commenting on an already computed figure. It never sees the raw CV at analysis time, and never assigns a score.",
    },

    challenges: {
      title: "Technical challenges",
      items: [
        { label: "Semantic matching measured, then switched off", detail: "The embedding model scored « Kubernetes / Bakery » above « Symfony / Laravel ». The layer is off by default, the measurement left reproducible." },
        { label: "A perfect threshold that indeed should not have been believed", detail: "On seven annotated cases the sweep gave 100 % precision and recall at 85 % — over a margin of a single point, and the README warned against believing it. Growing the set to thirty cases and 132 profiles makes the perfect split vanish: the optimal threshold drops to 73 % and still retains fifteen profiles wrongly. The engine did not change; the set grew large enough to show what it was already doing." },
        { label: "An agent that cannot decide", detail: "The agent prepares a file, writes the analysis and proposes a next step; it moves no application forward. The limit is not an instruction in a prompt but a property of the account: its role is absent from the list of accounts allowed to decide, and a direct call to the decision function would be refused and logged. The account is created inactive, with an unusable password." },
        { label: "A withdrawn consent that could fail to take effect", detail: "Two records written within the same clock tick — about 15 ms on Windows — could not be ordered, the primary key being a UUID. A withdrawal filed just after an agreement could therefore stay ineffective, and the system would have written to someone who had just asked for the opposite. On a tie, refusal now wins. A random-order run of the test suite revealed it, not a code review." },
      ],
    },

    impact: {
      title: "What it changes",
      items: [
        { label: "Score in 100 ms, reproducible", detail: "Computed with no model call: two runs give the same figure, and every component is inspectable." },
        { label: "Location bias neutralised", detail: "Impact ratio brought from 0.868 to 1.000 by blind screening, measured before and after across 396 rank comparisons." },
        { label: "Supervision measured, not assumed", detail: "That an agent cannot decide is shown by reading the code; that supervision is effective is measured. The contradiction rate, over 27 decisions: 26 % overall, but 36 % on proposed rejections against 15 % on proposed interviews. The breakdown carries the result — supervision loosens exactly where it commits least." },
        { label: "An Arabic CV becomes readable", detail: "An Arabic PDF stores presentation forms, not base letters: « سارة » written in the CV comes back as « ﺱﺍﺭﺓ ». Without normalisation, 2 fields of 8 are recovered; with it, 7 of 8." },
      ],
      note:
        "Figures taken from the repository's test datasets, reproducible with the README commands. Real-world shortlisting time savings were not measured, so they are not claimed.",
    },

    screenshots: [
      { file: "recruitment-ranking.png", caption: "Shortlist for a role, with the measured cut-off — the line marks, it does not reject" },
      { file: "recruitment-candidate.png", caption: "Profile extracted from the CV: every field cites the passage backing it" },
      { file: "recruitment-threshold.png", caption: "A perfect 85 % threshold on seven annotated cases — and the screen warns against trusting it" },
      { file: "recruitment-bias.png", caption: "Counterfactual bias audit: measured effect of each identity attribute" },
      { file: "recruitment-agent.png", caption: "An agent that prepares and proposes: 26 % of proposals contradicted, 36 % on rejections against 15 % on interviews" },
      { file: "recruitment-arabic.png", caption: "Arabic CV generated to measure extraction: 2 fields of 8 without normalisation, 7 with" },
    ],
    repoUrl: "https://github.com/baDrsh531/ai-recruitment-assistant",
    demo: { status: "pending", label: "Demo: code ready, deployment pending" },
  },
};
