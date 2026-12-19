// Les dix projets d'IA présentés dans la section « IA sur mesure » de l'accueil.
// Chaque projet part d'un problème vécu par des gens précis, et décrit ce que l'IA
// change pour eux. Aucun chiffre de résultat n'est avancé sans mesure réelle :
// les scores visibles sur les illustrations montrent le type de sortie du modèle.

import type { Language } from '../contexts/LanguageContext'

export type AiProjectId =
  | 'poules'
  | 'manioc'
  | 'signes'
  | 'sante'
  | 'radio'
  | 'somnolence'
  | 'posture'
  | 'prevision'
  | 'fraude'
  | 'factures'

export type AiProject = {
  id: AiProjectId
  domain: string
  title: string
  forWho: string
  problem: string
  steps: [string, string, string]
  impact: string
  tech: string[]
  /** étiquettes affichées dans l'illustration */
  labels: string[]
  /** statut, uniquement quand il est connu */
  status?: string
}

const fr: AiProject[] = [
  {
    id: 'poules',
    domain: 'Élevage',
    title: 'Repérer les poules malades avant la contagion',
    forWho: 'Éleveurs de poules pondeuses',
    problem:
      "Une poule malade se cache et mange moins. Quand l'éleveur s'en rend compte, la maladie a souvent gagné une partie du bâtiment et la ponte chute.",
    steps: [
      'Des caméras filment le poulailler en continu.',
      "Un modèle de vision analyse la posture, l'activité et l'apparence de chaque poule.",
      "L'éleveur reçoit une alerte sur son téléphone, avec la photo de la poule à isoler.",
    ],
    impact:
      "L'éleveur isole la poule et appelle le vétérinaire dès les premiers signes, au lieu de constater les pertes plusieurs jours plus tard. Il concentre ses visites sur les cas signalés plutôt que de surveiller chaque bande à l'œil.",
    tech: ['PyTorch', 'OpenCV', 'FastAPI', 'React Native', 'Raspberry Pi'],
    labels: [],
    status: 'Projet en cours, terminé à 90 %',
  },
  {
    id: 'manioc',
    domain: 'Agriculture',
    title: 'Diagnostiquer les maladies du manioc avec une photo',
    forWho: 'Petits producteurs et techniciens agricoles',
    problem:
      "La mosaïque et la striure brune peuvent détruire une grande partie d'une récolte de manioc. Les deux maladies se ressemblent au début, et un technicien ne peut pas passer dans chaque champ.",
    steps: [
      'Le producteur photographie une feuille avec son téléphone, même sans réseau.',
      'Un modèle installé sur le téléphone reconnaît la maladie et indique son niveau de confiance.',
      "L'application affiche les gestes à faire : arracher les plants touchés, choisir des boutures saines, prévenir la coopérative.",
    ],
    impact:
      "Le producteur sait en quelques secondes si son champ est touché et quoi faire, sans attendre la visite d'un technicien. La coopérative voit sur une carte où la maladie progresse et cible ses distributions de boutures saines.",
    tech: ['TensorFlow Lite', 'Keras', 'React Native', 'Expo', 'Supabase'],
    labels: ['Sain 0,95', 'Mosaïque 0,87'],
  },
  {
    id: 'signes',
    domain: 'Inclusion',
    title: 'Traduire la langue des signes en texte',
    forWho: 'Personnes sourdes ou malentendantes, guichets des services publics',
    problem:
      "À un guichet de mairie, d'hôpital ou de banque, une personne sourde doit souvent écrire sur un papier ou venir accompagnée. Très peu d'agents connaissent la langue des signes.",
    steps: [
      'Une caméra filme les mains et le visage de la personne qui signe.',
      'Le modèle suit 21 points sur chaque main et reconnaît les signes d’un vocabulaire choisi avec la communauté sourde.',
      "La phrase s'affiche sur l'écran de l'agent, qui répond par écrit ou à l'oral, transcrit en direct.",
    ],
    impact:
      "La personne sourde fait ses démarches seule, à son rythme, sans dépendre d'un proche. Le vocabulaire est construit avec des associations de sourds, qui valident chaque signe avant qu'il entre dans le modèle.",
    tech: ['MediaPipe', 'TensorFlow', 'Python', 'Next.js'],
    labels: ['« rendez-vous » 0,93', 'Je voudrais', 'un rendez-vous'],
  },
  {
    id: 'sante',
    domain: 'Santé',
    title: 'Un assistant pour les agents de santé communautaires',
    forWho: 'Agents de santé dans les villages et les quartiers',
    problem:
      "Loin du centre de santé, l'agent décide seul : soigner sur place, surveiller ou envoyer au dispensaire. Les guides officiels font des centaines de pages et ne tiennent pas dans une poche.",
    steps: [
      "L'agent pose sa question en français, à l'écrit ou à la voix.",
      "L'assistant cherche la réponse uniquement dans les guides validés par les autorités sanitaires et les protocoles du district.",
      "Il répond en quelques lignes et cite la page du guide. S'il ne trouve pas, il le dit et conseille d'appeler l'infirmier référent.",
    ],
    impact:
      "L'agent applique le protocole officiel au lieu de compter sur sa mémoire, et oriente plus vite les cas graves. Chaque réponse renvoie à sa source : l'infirmier référent peut vérifier ce que l'assistant a conseillé.",
    tech: ['LangChain', 'LLM', 'pgvector', 'FastAPI', 'React Native'],
    labels: ['Enfant 2 ans, fièvre et toux ?', 'Guide national p. 34', 'Protocole du district'],
  },
  {
    id: 'radio',
    domain: 'Santé',
    title: 'Trier les radios pulmonaires en attendant le radiologue',
    forWho: 'Hôpitaux de district et cliniques sans radiologue sur place',
    problem:
      "Beaucoup d'hôpitaux ont un appareil de radiographie mais pas de radiologue. Les clichés attendent parfois plusieurs jours une lecture à distance, y compris ceux des patients qui ne peuvent pas attendre.",
    steps: [
      'Le cliché est envoyé au modèle dès sa prise.',
      'Le modèle signale les images qui présentent des signes anormaux et colore les zones qui ont guidé sa décision.',
      'Les radios signalées passent en tête de la file du radiologue, qui garde seul la décision du diagnostic.',
    ],
    impact:
      "Les clichés les plus inquiétants sont lus en premier. Le modèle ne pose aucun diagnostic : il change l'ordre de lecture, et le radiologue voit sur chaque image pourquoi elle a été remontée.",
    tech: ['PyTorch', 'Grad-CAM', 'DICOM', 'FastAPI', 'Docker'],
    labels: ['À revoir 0,71'],
  },
  {
    id: 'somnolence',
    domain: 'Transport',
    title: "Alerter un chauffeur qui s'endort",
    forWho: 'Chauffeurs de taxi, de bus et de poids lourds',
    problem:
      'Les chauffeurs enchaînent de longues journées, souvent de nuit. La somnolence arrive sans prévenir, et quelques secondes d’inattention suffisent pour un accident.',
    steps: [
      'Une petite caméra fixée au tableau de bord filme le visage du conducteur.',
      "Le modèle mesure l'ouverture des yeux, les clignements et les bâillements, sans enregistrer la vidéo.",
      "En cas de somnolence, une alarme sonne dans la cabine et l'application indique l'aire de repos la plus proche.",
    ],
    impact:
      "Le chauffeur est averti avant le micro-sommeil, pas après. Les images restent dans le boîtier : la compagnie reçoit seulement le nombre d'alertes par trajet, pour adapter les horaires plutôt que surveiller ses chauffeurs.",
    tech: ['OpenCV', 'MediaPipe', 'Python', 'Raspberry Pi'],
    labels: ['Ouverture des yeux', 'Pause conseillée'],
  },
  {
    id: 'posture',
    domain: 'Santé au travail',
    title: 'Protéger le dos des manutentionnaires',
    forWho: 'Dockers, magasiniers, ouvriers du bâtiment',
    problem:
      "Soulever des charges le dos rond, des centaines de fois par jour, finit en douleurs chroniques et en arrêts de travail. Les formations aux bons gestes s'oublient vite une fois sur le terrain.",
    steps: [
      'Une caméra filme la zone de chargement.',
      "Un modèle d'estimation de pose place 17 points sur le corps et calcule l'angle du dos et des genoux à chaque levée.",
      "Le chef d'équipe reçoit un bilan anonyme : les postes où les gestes à risque se répètent, et à quelle heure.",
    ],
    impact:
      "L'entreprise corrige le poste de travail plutôt que de blâmer les ouvriers : hauteur des palettes, chariots, rotations. Le système ne garde aucune identité, seulement des angles et des horaires.",
    tech: ['YOLOv8-Pose', 'OpenCV', 'Python', 'Next.js'],
    labels: ['Dos penché 62°', 'Genoux 168°'],
  },
  {
    id: 'prevision',
    domain: 'Commerce',
    title: "Prévoir les ventes d'une boutique",
    forWho: 'Commerçants, grossistes et pharmacies de quartier',
    problem:
      "Un commerçant commande au jugé. Trop de stock immobilise sa trésorerie et les produits frais se perdent. Pas assez, et le client part chez le voisin.",
    steps: [
      "L'historique des ventes vient du logiciel de caisse, ou du cahier de caisse photographié.",
      'Le modèle apprend les saisons, les jours de marché, les fêtes et les fins de mois.',
      'Chaque semaine, le commerçant reçoit une liste : quoi commander, en quelle quantité, avant quel jour.',
    ],
    impact:
      "Le commerçant commande au plus juste et garde de la trésorerie pour autre chose. Il connaît mieux que personne les événements de son quartier : il les ajoute lui-même dans l'application, et la prévision en tient compte.",
    tech: ['Prophet', 'scikit-learn', 'pandas', 'FastAPI', 'Next.js'],
    labels: ["Aujourd'hui", 'Commander 40 sacs avant vendredi'],
  },
  {
    id: 'fraude',
    domain: 'Finance',
    title: 'Repérer les arnaques au mobile money',
    forWho: 'Opérateurs de mobile money, microfinance et leurs clients',
    problem:
      "Faux agents, transferts « envoyés par erreur », comptes ouverts pour encaisser des escroqueries : les victimes perdent de petites sommes qui comptent beaucoup pour elles, et l'argent disparaît en quelques minutes.",
    steps: [
      'Le modèle reçoit chaque transaction en temps réel : montant, heure, comptes concernés, historique.',
      'Il compare au comportement habituel du client et repère les comptes qui reçoivent l’argent de nombreuses victimes.',
      'Les transferts les plus suspects sont mis en attente quelques minutes, et le client reçoit un SMS pour confirmer.',
    ],
    impact:
      "Le client a le temps d'annuler avant que l'argent parte. L'opérateur voit les réseaux de comptes frauduleux et les bloque ensemble, au lieu de traiter les plaintes une par une.",
    tech: ['XGBoost', 'NetworkX', 'Kafka', 'Python', 'PostgreSQL'],
    labels: ['Compte suspect 0,88'],
  },
  {
    id: 'factures',
    domain: 'Administration',
    title: 'Saisir les factures sans les retaper',
    forWho: 'PME, cabinets comptables et associations',
    problem:
      "Chaque mois, quelqu'un recopie à la main des dizaines de factures et de reçus dans un tableur. C'est lent, des erreurs passent, et la comptabilité prend du retard.",
    steps: [
      'On photographie ou on scanne la facture, même froissée ou écrite à la main.',
      'Le modèle lit le texte et retrouve le fournisseur, la date, le montant et la TVA.',
      "Les champs arrivent dans le tableur ou le logiciel comptable. Une personne valide seulement ceux que le modèle juge incertains.",
    ],
    impact:
      "La personne chargée de la saisie vérifie au lieu de recopier, et garde son temps pour les cas qui demandent un vrai jugement. Les factures sont enregistrées le jour où elles arrivent.",
    tech: ['PaddleOCR', 'LayoutLM', 'Python', 'FastAPI', 'Supabase'],
    labels: ['Fournisseur', 'Date', 'Total', 'TVA', 'Ets Mabika', '12/03', '184 500 F', 'à vérifier'],
  },
]

const en: AiProject[] = [
  {
    id: 'poules',
    domain: 'Poultry farming',
    title: 'Spot sick hens before the disease spreads',
    forWho: 'Laying-hen farmers',
    problem:
      'A sick hen hides and eats less. By the time the farmer notices, the disease has often reached part of the house and egg production drops.',
    steps: [
      'Cameras film the hen house around the clock.',
      'A vision model analyses the posture, activity and appearance of each hen.',
      'The farmer gets an alert on their phone, with a photo of the hen to isolate.',
    ],
    impact:
      'The farmer isolates the hen and calls the vet at the first signs, instead of finding the losses days later. Their rounds focus on the flagged cases rather than watching every flock by eye.',
    tech: ['PyTorch', 'OpenCV', 'FastAPI', 'React Native', 'Raspberry Pi'],
    labels: [],
    status: 'In progress, 90% complete',
  },
  {
    id: 'manioc',
    domain: 'Agriculture',
    title: 'Diagnose cassava diseases from a photo',
    forWho: 'Smallholder farmers and agricultural technicians',
    problem:
      'Mosaic disease and brown streak can wipe out a large share of a cassava harvest. Both look alike early on, and a technician cannot visit every field.',
    steps: [
      'The farmer photographs a leaf with their phone, even offline.',
      'A model running on the phone recognises the disease and gives its confidence.',
      'The app lists what to do: pull out affected plants, pick healthy cuttings, notify the cooperative.',
    ],
    impact:
      'The farmer knows within seconds whether the field is affected and what to do, without waiting for a technician. The cooperative sees on a map where the disease is spreading and targets its distribution of healthy cuttings.',
    tech: ['TensorFlow Lite', 'Keras', 'React Native', 'Expo', 'Supabase'],
    labels: ['Healthy 0.95', 'Mosaic 0.87'],
  },
  {
    id: 'signes',
    domain: 'Inclusion',
    title: 'Translate sign language into text',
    forWho: 'Deaf and hard-of-hearing people, public service counters',
    problem:
      'At a town hall, hospital or bank counter, a deaf person often has to write on paper or bring someone along. Very few staff know sign language.',
    steps: [
      'A camera films the hands and face of the person signing.',
      'The model tracks 21 points on each hand and recognises signs from a vocabulary chosen with the deaf community.',
      'The sentence appears on the agent’s screen; the agent replies in writing or aloud, transcribed live.',
    ],
    impact:
      'Deaf people handle their own paperwork, at their own pace, without relying on a relative. The vocabulary is built with deaf associations, who validate each sign before it goes into the model.',
    tech: ['MediaPipe', 'TensorFlow', 'Python', 'Next.js'],
    labels: ['“appointment” 0.93', "I'd like", 'an appointment'],
  },
  {
    id: 'sante',
    domain: 'Health',
    title: 'An assistant for community health workers',
    forWho: 'Health workers in villages and neighbourhoods',
    problem:
      'Far from the health centre, the worker decides alone: treat on the spot, monitor, or refer to the clinic. The official guides run to hundreds of pages and do not fit in a pocket.',
    steps: [
      'The worker asks a question in their own language, typed or spoken.',
      'The assistant searches only the guides approved by the health authorities and the district protocols.',
      'It answers in a few lines and cites the page of the guide. If it finds nothing, it says so and advises calling the supervising nurse.',
    ],
    impact:
      'The worker follows the official protocol instead of relying on memory, and refers serious cases sooner. Every answer links to its source, so the supervising nurse can check what the assistant advised.',
    tech: ['LangChain', 'LLM', 'pgvector', 'FastAPI', 'React Native'],
    labels: ['Child, 2 y, fever and cough?', 'National guide p. 34', 'District protocol'],
  },
  {
    id: 'radio',
    domain: 'Health',
    title: 'Triage chest X-rays while waiting for the radiologist',
    forWho: 'District hospitals and clinics with no radiologist on site',
    problem:
      'Many hospitals have an X-ray machine but no radiologist. Images can wait days for a remote reading, including those of patients who cannot wait.',
    steps: [
      'Each image is sent to the model as soon as it is taken.',
      'The model flags images that show abnormal signs and highlights the areas that drove its decision.',
      'Flagged X-rays move to the top of the radiologist’s queue; the radiologist alone makes the diagnosis.',
    ],
    impact:
      'The most worrying images are read first. The model makes no diagnosis: it changes the reading order, and the radiologist sees on each image why it was moved up.',
    tech: ['PyTorch', 'Grad-CAM', 'DICOM', 'FastAPI', 'Docker'],
    labels: ['Review 0.71'],
  },
  {
    id: 'somnolence',
    domain: 'Transport',
    title: 'Alert drivers who are falling asleep',
    forWho: 'Taxi, bus and truck drivers',
    problem:
      'Drivers work long days, often at night. Drowsiness comes without warning, and a few seconds of inattention are enough for a crash.',
    steps: [
      'A small dashboard camera films the driver’s face.',
      'The model measures eye opening, blinking and yawning, without recording video.',
      'When drowsiness is detected, an alarm sounds in the cab and the app shows the nearest rest stop.',
    ],
    impact:
      'Drivers are warned before the microsleep, not after. Images stay in the device: the company only receives the number of alerts per trip, to adjust schedules rather than monitor its drivers.',
    tech: ['OpenCV', 'MediaPipe', 'Python', 'Raspberry Pi'],
    labels: ['Eye opening', 'Take a break'],
  },
  {
    id: 'posture',
    domain: 'Workplace health',
    title: "Protect warehouse workers' backs",
    forWho: 'Dockers, warehouse staff, construction workers',
    problem:
      'Lifting loads with a rounded back hundreds of times a day ends in chronic pain and sick leave. Safe-lifting training is quickly forgotten on the job.',
    steps: [
      'A camera films the loading area.',
      'A pose-estimation model places 17 points on the body and measures the back and knee angles at every lift.',
      'The team leader receives an anonymous report: the stations where risky lifts repeat, and at what time.',
    ],
    impact:
      'The company fixes the workstation rather than blaming workers: pallet height, trolleys, rotations. The system keeps no identities, only angles and times.',
    tech: ['YOLOv8-Pose', 'OpenCV', 'Python', 'Next.js'],
    labels: ['Back bent 62°', 'Knees 168°'],
  },
  {
    id: 'prevision',
    domain: 'Retail',
    title: "Forecast a shop's sales",
    forWho: 'Shopkeepers, wholesalers and local pharmacies',
    problem:
      'Shopkeepers order by guesswork. Too much stock ties up cash and fresh goods go to waste. Too little, and customers go next door.',
    steps: [
      'Sales history comes from the till software, or from a photographed sales book.',
      'The model learns the seasons, market days, holidays and month-ends.',
      'Every week, the shopkeeper gets a list: what to order, how much, and by which day.',
    ],
    impact:
      'Shopkeepers order what they need and keep cash for other things. They know their neighbourhood’s events better than anyone: they add them in the app, and the forecast takes them into account.',
    tech: ['Prophet', 'scikit-learn', 'pandas', 'FastAPI', 'Next.js'],
    labels: ['Today', 'Order 40 bags by Friday'],
  },
  {
    id: 'fraude',
    domain: 'Finance',
    title: 'Catch mobile money scams',
    forWho: 'Mobile money operators, microfinance institutions and their customers',
    problem:
      'Fake agents, transfers “sent by mistake”, accounts opened to collect scam money: victims lose small sums that matter a lot to them, and the money is gone within minutes.',
    steps: [
      'The model receives every transaction in real time: amount, time, accounts involved, history.',
      'It compares it with the customer’s usual behaviour and spots accounts receiving money from many victims.',
      'The most suspicious transfers are held for a few minutes, and the customer gets a text message to confirm.',
    ],
    impact:
      'Customers have time to cancel before the money leaves. The operator sees networks of fraudulent accounts and blocks them together, instead of handling complaints one by one.',
    tech: ['XGBoost', 'NetworkX', 'Kafka', 'Python', 'PostgreSQL'],
    labels: ['Suspicious account 0.88'],
  },
  {
    id: 'factures',
    domain: 'Administration',
    title: 'Enter invoices without retyping them',
    forWho: 'Small businesses, accounting firms and non-profits',
    problem:
      'Every month, someone copies dozens of invoices and receipts into a spreadsheet by hand. It is slow, mistakes slip through, and the books fall behind.',
    steps: [
      'The invoice is photographed or scanned, even crumpled or handwritten.',
      'The model reads the text and finds the supplier, date, amount and VAT.',
      'The fields land in the spreadsheet or accounting software. A person only checks the ones the model is unsure about.',
    ],
    impact:
      'The person in charge checks instead of copying, and keeps their time for cases that need real judgement. Invoices are recorded the day they arrive.',
    tech: ['PaddleOCR', 'LayoutLM', 'Python', 'FastAPI', 'Supabase'],
    labels: ['Supplier', 'Date', 'Total', 'VAT', 'Ets Mabika', '03/12', '184,500 F', 'to check'],
  },
]

export const aiProjects: Record<Language, AiProject[]> = { fr, en }

export const aiProjectsTexts = {
  fr: {
    title: 'IA sur mesure',
    intro:
      "Dix systèmes d'IA, chacun construit autour d'un problème précis : un éleveur, un chauffeur, une clinique, un commerçant. Ouvrez une carte pour voir comment l'IA fonctionne et ce qu'elle change pour les gens qui l'utilisent.",
    open: 'Voir le projet',
    forWho: 'Pour qui',
    problem: 'Le problème',
    how: "Ce que fait l'IA",
    impact: 'Ce que ça change',
    tech: 'Technologies',
    cta: "Parler d'un projet comme celui-ci",
    details: 'Voir le projet en détail',
    close: 'Fermer',
    previous: 'Projet précédent',
    next: 'Projet suivant',
    note: "Les cadres, points et scores de l'image illustrent le type de résultat que produit le modèle.",
    customTitle: "Votre problème n'est pas dans la liste ?",
    customText:
      "Décrivez-le-moi. Je vous dis si une IA peut le résoudre, avec quelles données, et ce qu'elle ne fera pas.",
    customCta: 'Décrire mon projet',
  },
  en: {
    title: 'Custom AI',
    intro:
      'Ten AI systems, each built around a specific problem: a farmer, a driver, a clinic, a shopkeeper. Open a card to see how the AI works and what it changes for the people who use it.',
    open: 'See the project',
    forWho: 'Who it is for',
    problem: 'The problem',
    how: 'What the AI does',
    impact: 'What it changes',
    tech: 'Technologies',
    cta: 'Talk about a project like this',
    details: 'See the full project',
    close: 'Close',
    previous: 'Previous project',
    next: 'Next project',
    note: 'The boxes, points and scores in the image illustrate the kind of output the model produces.',
    customTitle: 'Your problem is not on the list?',
    customText:
      'Describe it to me. I will tell you whether an AI can solve it, with what data, and what it will not do.',
    customCta: 'Describe my project',
  },
} as const
