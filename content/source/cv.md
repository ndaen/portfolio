# Noah Daën

**Développeur Full Stack · Symfony / API Platform · React Native**

Paris · daennoah@gmail.com · [linkedin.com/in/noah-daen](https://www.linkedin.com/in/noah-da%C3%ABn-25102422b/) · [github.com/ndaen](https://github.com/ndaen)

## Summary

Deux ans et demi en alternance chez Sampleo (Webedia Group) sur des produits en production : features de bout en bout (API Platform et React Native), outils back-office, intégration d'IA et refonte mobile en Expo / TypeScript. Diplômé du Master Expert Informatique d'Epitech en 2026, je cherche un premier poste en CDI où concevoir des services robustes et automatiser ce qui peut l'être.

## Experience

### Développeur Full Stack (alternance) — Sampleo · Webedia Group, Paris
*Février 2024 – Septembre 2026*

Équipe tech transverse de six personnes (product owner, lead développeur, développeurs) sur deux produits : Sampleo, plateforme de marketing participatif (site web Symfony, back-office et application mobile React Native à 78 000 utilisateurs uniques mensuels), et myCreators, son équivalent pour les créateurs de contenu. Sprints de deux semaines, Jira, revues de code systématiques sur GitLab, Docker.

- Évolutions et livraison de versions de l'application mobile Sampleo existante (React Native bare workflow), utilisée par 78 000 utilisateurs uniques mensuels.
- Migration complète de l'application mobile Sampleo du bare workflow React Native vers un projet Expo / TypeScript réécrit de zéro : cadrage de l'épique, découpage en tickets et réalisation de l'ensemble, menés seul depuis fin août 2026. En phase de test avant publication.
- Page « Mes défis » (gamification de l'app Sampleo), développée de bout en bout : endpoints API Platform (progression, classement global, classement de parrainage) et écran React Native. Proposition d'un nouveau design de modale, adopté sur toute l'application puis sur myCreators.
- Extraction automatique du RIB sur myCreators : POC avec des librairies JavaScript, intégration au front, puis fallback par IA (Gemini) pour les documents scannés ou atypiques. En production.
- Outil back-office de création de missions multiples (Symfony, Twig) : une demi-journée à une journée gagnée par campagne pour les project managers.
- Chantier accessibilité RGAA sur Sampleo et myCreators, pris en main et découpé en 17 tickets : score Lighthouse accessibilité de 100 sur les pages auditées, conventions ARIA adoptées par l'équipe.
- POC TwitchTracker : outil d'analyse des streamers francophones émergents, trois jobs Node / Express en cron, agrégation en sessions, dashboard, déployé en Docker Compose.
- Développement assisté par IA au quotidien (Claude Code).

Stack : PHP · Symfony · API Platform · Doctrine · React Native · Expo · TypeScript · Node.js · MySQL · Docker · GitLab

### Stagiaire développement web — Sampleo · Webedia Group
*Janvier – Février 2023*

- Développement de fonctionnalités front et back sur la plateforme Symfony ; stage converti en alternance.

Stack : PHP · Symfony · JavaScript · CSS

### Stagiaire développeur — Sampleo · Webedia Group
*Mai – Juillet 2022*

- Premier contact avec la base de code Symfony : corrections et petites évolutions encadrées.

Stack : PHP · Symfony

## Projects

### Rythmix — React Native · AdonisJS · Expo
Projet de fin d'études. App musicale gamifiée : succès, niveaux, badges et classements entre joueurs. Lead développeur de l'équipe : mise en place de la méthode Scrum, organisation du travail et revue de code des contributions. CI/CD GitLab : tests unitaires front et API à chaque PR, build de test Expo automatique.

### CryptoViz — Kafka · Spark · NestJS · React
Pipeline temps réel de cours crypto, calcul du VWAP et visualisation en continu.

### Travel Order Resolver — Python · spaCy · CamemBERT · HuggingFace
Projet Epitech (2026) en équipe : extraction des villes de départ et d'arrivée dans des demandes de trajet en français, puis pathfinding (Dijkstra) sur le réseau SNCF. Dataset synthétique bruité (sans accents, fautes de frappe), comparaison d'une baseline à règles, de spaCy et de CamemBERT ; fine-tuning de CamemBERT en reconnaissance d'entités : F1 de 0,99 sur le jeu de test, contre 0,95 pour spaCy. Modèle publié sur HuggingFace Hub. Principal contributeur : génération du dataset, fine-tuning, pathfinding, front React.

### HomePedia — Hadoop · Spark · cartographie
Analyse Big Data du marché immobilier français avec visualisations interactives.

### KubeQuest — Kubernetes · ArgoCD · Kyverno · Helm · Ansible
Projet Cloud Epitech en équipe de 4 : reprise d'une application Laravel volontairement vulnérable, déployée sur un cluster Kubernetes complet. Déploiement de Kyverno via ArgoCD et écriture des policies de sécurité (baseline, restricted, limites de ressources, exclusions de namespaces) ; dashboard Headlamp en GitOps ; MySQL par chart Helm avec sauvegarde CronJob, NetworkPolicy et exécution en utilisateur non privilégié ; playbooks Ansible pour containerd.

### Gilded Rose Refactoring Kata — TypeScript
Kata de refactoring : reprise d'un code legacy et restructuration en s'appuyant sur les tests.

### Workflow agentique /epcc — Claude Code · agents · skills
Workflow de développement multi-agents conçu et piloté avec Claude Code : un skill orchestrateur délègue le plan à un agent planner (Opus, lecture seule), le code à un agent dev (Sonnet) et la revue à un agent reviewer (Opus, lecture seule). Boucle dev ↔ revue limitée à 3 tours avant de rendre la main, commit restreint aux seuls fichiers de la tâche.

### Atelier éditorial LinkedIn (Juno) — Claude Code · agents · skills · Buffer
Chaîne de production des posts LinkedIn de l'agence Juno, conçue et pilotée avec Claude Code : 5 agents (atelier, stratège, rédacteur, directeur artistique, relecteur) et 5 skills, de la recherche d'idées à la relecture puis à la programmation du post dans Buffer.

### Wally — Electron · TypeScript · Claude Agent SDK
Application Mac construite sur le Claude Agent SDK, conçue et pilotée avec Claude Code : affiche et pilote les sessions Claude Code (conversation, fichiers du projet, sous-agents en direct qu'on peut arrêter). Dépôt public : github.com/ndaen/wally.

### Linky — Bash · Swift · Cloudflare Workers · R2 · D1
Outil de publication de pages HTML et de sites statiques (CLI et app de barre de menus), servis par un Cloudflare Worker même Mac éteint : mot de passe, expiration, compteur de visites, plusieurs domaines. Skill Claude Code pour publier depuis une session ; 114 tests sur le Worker. Conçu et piloté avec Claude Code.

### Zoidberg 2.0 — Python · scikit-learn · OpenCV
Projet Epitech (2025) : détection de pneumonie sur radiographies pulmonaires. Prétraitement OpenCV, régression logistique et arbre de décision, validation croisée stratifiée en 5 plis, recherche d'hyperparamètres, puis seuil de décision ajusté pour privilégier la détection : rappel de 95,4 % sur les pneumonies et AUC de 0,90 sur le jeu de test.

## Education

- **Master Expert Informatique** — Epitech, Paris · 2023 – 2026
- **BTS SIO option SLAM** — ORT Montreuil · 2021 – 2023

## Certifications

- **Claude Code 101** — Anthropic (Claude Academy) · 2026 · [vérifier](https://academy.claude.com/verify/64f5c8dff66d623f394dc74c4b77373e)
- **Claude Code in Action** — Anthropic (Claude Academy) · 2026 · [vérifier](https://academy.claude.com/verify/83c2115514df3ff48afb0fbc533f9e7a)

## Skills

- **Backend :** PHP, Symfony, API Platform, Doctrine, Node.js, AdonisJS, NestJS
- **Mobile :** React Native (bare workflow et Expo), TypeScript, iOS et Android
- **Front :** TypeScript, React, JavaScript, CSS
- **Data :** Kafka, Spark, Hadoop, PostgreSQL / MySQL
- **Authentification :** JWT avec API Platform, OAuth2 / OIDC (connexion GitHub, connexion Google), sessions sur API AdonisJS (projets Epitech et personnels)
- **DevOps :** Linux et macOS (shell, terminal au quotidien), Docker, Kubernetes, ArgoCD, GitOps, Kyverno, Helm, Ansible, Git / GitLab, revues de code, CI/CD (GitHub Actions, GitLab CI) sur projets Epitech
- **Méthodes :** Scrum en entreprise (sprint planning, sprint review, raffinement et création de tickets, Jira) et mis en place sur le projet de fin d'études
- **IA :** Intégration d'API LLM (Gemini) en production, extraction de documents, Claude Code (agents, sous-agents, skills, workflows multi-agents), Claude Agent SDK, NLP (spaCy, fine-tuning de CamemBERT avec HuggingFace Transformers), machine learning (Python, scikit-learn, OpenCV), développement assisté par IA

## Languages

- Français : natif
- Anglais : TOEIC 780

## Availability

Disponible immédiatement · CDI · Paris et Île-de-France, télétravail partiel

## Interests

Musique · Jeux de société · Cinéma
