export const DOCUMENT_TITLE = "De Excel aux People Analytics, état des lieux de la Data RH en France";

export const PDF_CONTENT = `
TITRE: De Excel aux People Analytics, état des lieux de la Data RH en France et recommandations.
SOUS-TITRE: Découvrez les résultats de notre étude et les clés pour structurer votre démarche.
AUTEUR: Arnaud Coulon

CHAPÔ:
Notre analyse de 160 000 offres d'emploi RH le confirme : la Data est partout, mais les pratiques restent artisanales. Excel domine, les People Analytics émergent. État des lieux et recommandations.

INTRODUCTION:
"Data RH". Deux mots dans la bouche de tous les DRH, mais qui recouvrent différentes réalités. Pour certains, il s'agit des données et de leur gestion : données de gestion, définitions, gestion des référentiels... Pour d'autres, ce sont les initiatives qui valorisent ces données : tableaux de bord, analytiques, automatisation.
Cela s’appelle une métonymie : on désigne le contenu (les données) et le contenant (leur valorisation) par le même terme. Dans le monde anglo-saxon, la distinction est plus nette : la "Data" d'un côté, les "Analytics" de l'autre. Mais en France, cette ambiguïté révèle un phénomène plus profond : une fonction RH qui cherche encore ses repères entre gestion et valorisation des données.

MÉTHODOLOGIE:
Nous avons souhaité faire un état des lieux. Pour se faire, nous avons analysé 160 000 offres d'emploi RH publiées sur Hellowork entre septembre 2023 et septembre 2025.
Les résultats sont sans appel : la Data RH est omniprésente, et même si ses pratiques tendent à se moderniser, elles restent inscrites dans des pratiques artisanales et tournées davantage vers les processus et le reporting réglementaire que vers l’aide à la décision.
84% des offres mentionnent une composante Data.

RÉPARTITION DES COMPOSANTES DATA (FIGURE 1):
- 28% des offres sont centrées sur la gestion des données : administration SIRH, qualité, architecture…
- 32% mettent l'accent sur la valorisation : Reporting, Analytiques, Automatisation
- 24% sont mixtes, sans dominante claire (<60%)
- 16% Pas de composante Data

PORTRAIT D'UNE FONCTION ARTISANALE:
Du côté de la valorisation : Excel domine, les People Analytics s’installent.
- Excel est présent dans 49% offres.
- Reporting et contrôles de gestion sociale : 27% de présence.
- People Analytics (valorisations avancées) : 19% des offres.
- Intelligence artificielle & automatisation : 8%.
- Autre outil BI : 2%.

Du côté de la gestion : les SIRH écrasent tout (FIGURE 3).
- SIRH et outils dominent dans 49% des offres d’emploi.
- Gouvernance et qualité des données : 22% des offres.
- Architecture et modélisation : 21% des offres.
- Protection des données : 5%.
- Master Data & Référentiels : 1%.

TENDANCES (FIGURE 4):
Le volume des offres d’emploi RH évoquant la data a augmenté de 6pts en 2 ans.
Cette croissance se fait particulièrement au profit des pratiques de valorisation modernes : Intelligence Artificielle et automatisation (+53%), People Analytics (+50%) et visualisation.
Néanmoins, nous observons une baisse d’importance relative des thématiques liées à la gestion des données : data gouvernance (-15%), architecture et modélisation (-6%).

LES 7 PILIERS (FRAMEWORK DATA RH):
Je vous propose 7 piliers permettant de couvrir les sujets Data au service des RH.

1. Stratégie (Fondation/Orchestration/Valorisation)
Sans vision stratégique, les initiatives Data RH restent des projets isolés.
3 actions clés : Interroger vos parties prenantes, Prioriser vos chantiers, Construire un business case.

2. Culture (Fondation)
Développer une culture Data.
3 actions clés : Former aux fondamentaux, Créer des communautés, Célébrer les succès.

3. Architecture (Fondation)
Le système nerveux de la fonction RH. Organisation des données dans les applicatifs.
3 actions clés : Centraliser, Normaliser, Valoriser.

4. Gouvernance (Orchestration)
Le socle de toute stratégie Data efficace. Règles, rôles et responsabilités.
3 actions clés : Nommer des Data owners, Alimenter un dictionnaire des données, Installer un processus qualité.

5. Confidentialité (Orchestration)
Un pilier de la confiance. Privacy by design.
3 actions clés : Sensibiliser les équipes RH, Minimiser les usages, Cartographier les risques.

6. Analytique (Valorisation)
Transformer les données en insights, les insights en actions. 4 niveaux : descriptif, diagnostique, prédictif, prescriptif.
Défis : Poser les bonnes questions, Collecter des données pertinentes, Raconter une histoire (Storytelling).

7. Automatisation (Valorisation)
Libérer le potentiel des équipes RH (RPA, IA).
Cas d'usage : Lecture automatique CV/arrêts maladie, Chatbot RH, Génération contenus formation.

GLOSSAIRE:
- Architecture : organisation technique (collecte, transformation, stockage).
- Data : résultat d’une mesure.
- Gouvernance : normes de gestion des données.
- People Analytics : techniques de recherche et d’analyses de données relatives aux talents.
- Modélisation : représentation des données (structures/liens).
- Robotic Process Automation (RPA) : robots virtuels simulant le comportement humain.
`;

export const SUGGESTED_QUESTIONS = [
  "Quels sont les chiffres clés de l'étude ?",
  "Quelle est la différence entre Data et Analytics ?",
  "Quels sont les 7 piliers du framework RH ?",
  "Quelle est la place d'Excel aujourd'hui ?",
  "C'est quoi la 'métonymie' expliquée dans le texte ?"
];
