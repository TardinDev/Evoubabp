// Contenu de l'étude de cas « IA de détection des maladies chez les poules pondeuses ».
// Les deux langues partagent la même structure : la page affiche l'une ou l'autre.

export const PROJET_POULES_PATHS = {
  fr: '/projets/ia-detection-maladies-poules',
  en: '/en/projects/ai-poultry-disease-detection',
} as const

const IMG = '/images/projets/poules'

export type Detection = {
  x: number
  y: number
  w: number
  h: number
  status: 'ok' | 'watch'
  label: string
}

// Positions en % de l'image detection-poules.jpg (illustration, pas une sortie réelle du modèle).
const DETECTIONS = (normal: string, watch: string): Detection[] => [
  { x: 2, y: 22, w: 20, h: 55, status: 'ok', label: `${normal} 0,94` },
  { x: 29, y: 33, w: 21, h: 40, status: 'ok', label: `${normal} 0,91` },
  { x: 51, y: 52, w: 28, h: 42, status: 'ok', label: `${normal} 0,89` },
  { x: 73, y: 9, w: 25, h: 56, status: 'watch', label: `${watch} 0,62` },
]

export const PHOTO_CREDITS = [
  { file: `${IMG}/detection-poules.webp`, title: 'Poultry birds', author: 'Marvellousdurowaiye', url: 'https://commons.wikimedia.org/wiki/File:Poultry_birds.jpg' },
  { file: `${IMG}/poulailler-cages.webp`, title: 'Layers in a poultry house in Sebele', author: 'Chandapiwa Malema', url: 'https://commons.wikimedia.org/wiki/File:Layers_in_a_poultry_house_in_Sebele.jpg' },
  { file: `${IMG}/poule-malade.webp`, title: 'A sick standing chicken', author: 'Ibrahim Achiri', url: 'https://commons.wikimedia.org/wiki/File:A_sick_standing_chicken.jpg' },
  { file: `${IMG}/fientes-litiere.webp`, title: 'Chicken droppings', author: 'Chandapiwa Malema', url: 'https://commons.wikimedia.org/wiki/File:Chicken_droppings.jpg' },
  { file: `${IMG}/elevage-pondeuses.webp`, title: 'Off layers at the farm', author: 'CharlesPoterai', url: 'https://commons.wikimedia.org/wiki/File:Off_layers_at_the_farm.jpg' },
]

const fr = {
  meta: {
    title: 'IA de détection des maladies chez les poules pondeuses : le projet et sa méthode',
    description:
      "Comment j'ai conçu une IA de vision par ordinateur qui repère les poules malades et les fientes anormales dans un élevage de pondeuses : données, modèle, déploiement et limites.",
  },
  breadcrumb: { home: 'Accueil', current: 'IA pour les poulaillers' },
  hero: {
    status: 'Projet en cours de développement',
    title: 'Une IA qui repère les poules malades avant que la maladie se propage',
    lead:
      "Des caméras filment le poulailler. Un modèle de vision par ordinateur observe chaque poule et les fientes, et l'éleveur reçoit une alerte sur son téléphone dès qu'un signe anormal apparaît. Voici le projet, étape par étape, et la méthode que vous pouvez appliquer à votre propre activité.",
    ctaPrimary: 'Appliquer cette méthode à mon activité',
    ctaSecondary: 'Voir la méthode',
    imageAlt: "Poules pondeuses en cage, chacune encadrée par l'IA avec son état et un score de confiance",
    caption: "Illustration : à quoi ressemble une détection. Trois poules jugées normales, une à surveiller car immobile et tête cachée depuis longtemps.",
    legendOk: 'Normale',
    legendWatch: 'À surveiller',
  },
  problem: {
    title: "Le problème : un éleveur ne peut pas regarder chaque poule toute la journée",
    paragraphs: [
      "Dans un bâtiment de pondeuses, des centaines ou des milliers de poules vivent côte à côte. Une poule malade se fait discrète : elle se met en boule, mange moins, s'isole. Quand les signes deviennent visibles au passage de l'éleveur, la maladie a parfois déjà gagné d'autres poules.",
      "Les conséquences arrivent vite : la ponte baisse, des poules meurent, et il faut parfois traiter tout le lot. Repérer la première poule malade quelques heures ou quelques jours plus tôt change le résultat.",
    ],
    imageAlt: "Allée d'un bâtiment de poules pondeuses en cages superposées",
    goalTitle: "L'objectif du projet",
    goal:
      "Surveiller le poulailler en continu et prévenir l'éleveur tôt, sans remplacer le vétérinaire : l'IA signale, l'humain décide.",
  },
  signals: {
    title: "Ce que l'IA observe",
    intro: "Le modèle s'appuie sur trois familles de signes, tous visibles à la caméra. Chacun seul peut tromper ; c'est leur combinaison qui déclenche une alerte.",
    items: [
      {
        title: 'La posture',
        text: "Une poule malade se tient souvent en boule, plumes ébouriffées, ailes tombantes, tête rentrée ou yeux fermés. Le modèle classe la posture de chaque poule détectée : normale ou suspecte.",
        image: `${IMG}/poule-malade.webp`,
        imageAlt: 'Poule malade debout, plumes gonflées et queue basse, à l’écart',
      },
      {
        title: "L'activité",
        text: "Le suivi image par image mesure combien de temps chaque poule reste immobile, si elle va à la mangeoire et à l'abreuvoir, et si elle s'écarte du groupe. Une poule immobile quelques secondes n'a rien d'inquiétant ; immobile pendant une heure, elle devient suspecte.",
      },
      {
        title: 'Les fientes',
        text: "Une caméra filme les tapis ou la litière sous les poules. Un second modèle classe l'aspect des fientes. Leur couleur et leur consistance comptent parmi les premiers signes d'un problème digestif ou infectieux.",
        image: `${IMG}/fientes-litiere.webp`,
        imageAlt: 'Litière de poulailler couverte de fientes',
      },
    ],
  },
  droppings: {
    title: 'Lire les fientes : ce que le modèle apprend à distinguer',
    intro:
      "Le modèle ne pose pas de diagnostic. Il range chaque zone de fientes dans une catégorie, et certaines catégories déclenchent une alerte à faire vérifier par le vétérinaire.",
    colAspect: 'Aspect',
    colMeaning: 'Ce que ça peut indiquer',
    colAction: "Réaction de l'IA",
    rows: [
      { tone: 'normal', aspect: 'Brunes, moulées, avec un dépôt blanc', meaning: 'Fiente normale. Le blanc correspond à l’acide urique, éliminé avec les fientes.', action: 'Aucune alerte' },
      { tone: 'normal', aspect: 'Brun foncé, pâteuses, odeur forte (fientes cæcales)', meaning: 'Normales quand elles restent occasionnelles : les cæcums se vident quelques fois par jour.', action: 'Aucune alerte' },
      { tone: 'alert', aspect: 'Présence de sang', meaning: 'Souvent associée à la coccidiose, une maladie parasitaire de l’intestin.', action: 'Alerte prioritaire' },
      { tone: 'alert', aspect: 'Vertes', meaning: 'Peut indiquer une poule qui ne mange plus, ou une maladie infectieuse comme la maladie de Newcastle.', action: 'Alerte' },
      { tone: 'watch', aspect: 'Très liquides', meaning: 'Diarrhée : chaleur, alimentation, ou infection.', action: 'À surveiller, alerte si cela dure' },
      { tone: 'watch', aspect: 'Blanches et crayeuses, collées aux plumes', meaning: 'Peut indiquer un problème rénal ou une infection.', action: 'À surveiller, alerte si cela dure' },
    ],
    note: 'Ces correspondances sont des repères généraux. Le vétérinaire valide les catégories utilisées pour entraîner le modèle et pose le diagnostic.',
  },
  process: {
    title: 'Comment je construis cette IA, étape par étape',
    intro:
      "La méthode compte plus que le modèle. C'est elle qui rend le projet fiable, et c'est elle que je réutilise pour d'autres domaines.",
    steps: [
      {
        title: "Cadrer avec l'éleveur et le vétérinaire",
        text: "Avant toute ligne de code, on fixe les signes à surveiller, le nombre de fausses alertes acceptable par jour et la façon de prévenir l'éleveur. Ce cadrage décide de tout le reste.",
        output: 'Liste des signes, objectifs chiffrés, format des alertes',
      },
      {
        title: 'Collecter des images du vrai terrain',
        text: "Des caméras placées au-dessus des cages, des mangeoires et des zones de fientes enregistrent le poulailler à différentes heures, sous différentes lumières. Un modèle entraîné sur des photos trop propres échoue dans un vrai bâtiment.",
        output: 'Plusieurs milliers d’images, matin, midi, soir',
      },
      {
        title: 'Annoter les images',
        text: "Sur chaque image, on dessine un cadre autour de chaque poule, on indique sa posture, et on classe les zones de fientes. Le vétérinaire valide les exemples de poules malades : un modèle apprend aussi les erreurs de ses exemples.",
        output: 'Jeu de données annoté et validé',
      },
      {
        title: 'Entraîner les modèles',
        text: "Je pars d'un détecteur d'objets déjà entraîné sur des millions d'images, puis je l'adapte aux poules (apprentissage par transfert). Un second modèle classe les fientes. Les images d'un même jour restent ensemble dans l'entraînement ou dans le test, jamais réparties entre les deux, pour ne pas fausser les résultats.",
        output: 'Un détecteur de poules, un classifieur de postures, un classifieur de fientes',
      },
      {
        title: 'Mesurer honnêtement',
        text: "Je teste les modèles sur des journées qu'ils n'ont jamais vues. Deux chiffres comptent : la part des poules malades repérées (le rappel) et la part des alertes justes (la précision). Trop d'alertes fausses, et l'éleveur cesse de les lire.",
        output: 'Rappel, précision et matrice de confusion sur des jours inédits',
      },
      {
        title: 'Installer sur place, sans dépendre d’internet',
        text: "Le modèle tourne sur un petit ordinateur de type Raspberry Pi relié aux caméras, dans le bâtiment. Les images ne quittent pas l'élevage. Seule l'alerte part vers le téléphone, ce qui fonctionne avec un réseau mobile faible.",
        output: 'Boîtier autonome, alertes sur téléphone',
      },
      {
        title: 'Suivre et améliorer',
        text: "Chaque alerte confirmée ou rejetée par l'éleveur devient un nouvel exemple. Je réentraîne le modèle régulièrement pour qu'il s'adapte au bâtiment, aux saisons et aux nouvelles bandes de poules.",
        output: 'Un modèle qui progresse avec l’élevage',
      },
    ],
  },
  architecture: {
    title: "Le système, de la caméra au téléphone de l'éleveur",
    nodes: [
      { title: 'Caméras', text: 'Au-dessus des cages, des mangeoires et des fientes' },
      { title: 'Boîtier dans le bâtiment', text: 'Détection, suivi et classification, sans internet' },
      { title: 'Score d’alerte', text: 'Posture, activité et fientes combinées sur la durée' },
      { title: 'Téléphone de l’éleveur', text: 'Photo, position dans le bâtiment, signe observé' },
    ],
    alert: {
      app: 'Alerte poulailler',
      time: 'il y a 2 min',
      title: 'Poule à surveiller, rangée 3, cage 12',
      body: 'Immobile depuis 1 h 10, plumes ébouriffées. Fientes vertes détectées sous la cage.',
      action: 'Voir la photo',
    },
    alertCaption: "Exemple d'alerte (illustration)",
    stackTitle: 'Technologies',
    stack: ['Python', 'PyTorch', 'OpenCV', 'Google Colab', 'Raspberry Pi', 'FastAPI', 'React Native', 'PostgreSQL'],
  },
  limits: {
    title: 'Ce que cette IA ne fait pas',
    items: [
      "Elle ne pose pas de diagnostic : elle signale une poule ou des fientes anormales, le vétérinaire décide.",
      "Elle ne voit que ce que filment les caméras : une poule cachée derrière les autres peut échapper à la détection.",
      "Elle doit apprendre chaque nouveau bâtiment : lumière, cages et race de poules changent l'image.",
    ],
  },
  domains: {
    title: 'La même méthode pour votre activité',
    intro:
      "Cadrer, collecter, annoter, entraîner, mesurer, déployer, suivre : ces étapes valent pour tout problème qu'une caméra ou des données peuvent observer.",
    items: [
      { title: 'Agriculture', text: 'Repérer les maladies des feuilles de manioc, de cacao ou de bananier à partir d’une photo prise au téléphone.' },
      { title: 'Élevage', text: 'Surveiller des bovins, des porcs ou des poissons : boiterie, comportement, mortalité.' },
      { title: 'Industrie', text: 'Détecter un défaut sur une chaîne de production avant que la pièce parte au client.' },
      { title: 'Commerce', text: 'Compter des produits en rayon ou des passages en magasin, repérer une rupture de stock.' },
      { title: 'Santé', text: 'Trier des images ou des documents pour aider les équipes à traiter les cas urgents en premier.' },
      { title: 'Logistique', text: 'Lire des étiquettes, compter des colis, vérifier un chargement à partir d’une caméra.' },
    ],
  },
  cta: {
    title: 'Un problème que vos yeux ne peuvent pas surveiller en continu ?',
    text: "Décrivez-le moi : ce que vous voulez repérer, les images ou les données dont vous disposez, et où le système doit fonctionner. Je vous dis si une IA peut le faire, avec quelles données, et comment on s'y prend.",
    primary: 'Décrire mon projet par email',
    secondary: 'Utiliser le formulaire de contact',
    mailSubject: 'Projet IA : appliquer la méthode à mon activité',
    reassurance: 'Je travaille à distance avec des entreprises au Gabon, en Côte d’Ivoire, au Canada, aux États-Unis et en France.',
  },
  credits: {
    title: 'Crédits photos',
    text: 'Photos issues de Wikimedia Commons, sous licence CC BY-SA 4.0. Les cadres de détection et l’alerte sont des illustrations ajoutées sur ces photos.',
    by: 'par',
  },
  blogLink: { text: 'Lire aussi l’article : comment fonctionne la vision par ordinateur au poulailler', href: '/blog/ia-detection-maladies-poules-pondeuses' },
  detections: DETECTIONS('Normale', 'À surveiller'),
}

export type ProjetPoulesContent = typeof fr

const en: ProjetPoulesContent = {
  meta: {
    title: 'AI that detects disease in laying hens: the project and its method',
    description:
      'How I built a computer vision AI that spots sick hens and abnormal droppings in egg-laying farms: data, model, on-site deployment and limits.',
  },
  breadcrumb: { home: 'Home', current: 'AI for hen houses' },
  hero: {
    status: 'Project in development',
    title: 'An AI that spots sick hens before the disease spreads',
    lead:
      'Cameras film the hen house. A computer vision model watches every hen and the droppings, and the farmer gets an alert on their phone as soon as something looks wrong. Here is the project, step by step, and the method you can apply to your own business.',
    ctaPrimary: 'Apply this method to my business',
    ctaSecondary: 'See the method',
    imageAlt: 'Laying hens in cages, each framed by the AI with its status and a confidence score',
    caption: 'Illustration of a detection: three hens rated normal, one to watch because it has stayed still with its head hidden for a long time.',
    legendOk: 'Normal',
    legendWatch: 'To watch',
  },
  problem: {
    title: 'The problem: a farmer cannot watch every hen all day long',
    paragraphs: [
      'In a laying house, hundreds or thousands of hens live side by side. A sick hen keeps a low profile: it hunches up, eats less, moves away from the flock. By the time the signs are obvious on a walk-through, the disease may already have reached other hens.',
      'The consequences come fast: egg production drops, hens die, and sometimes the whole flock needs treatment. Spotting the first sick hen a few hours or days earlier changes the outcome.',
    ],
    imageAlt: 'Aisle of a laying house with stacked cages',
    goalTitle: 'Project goal',
    goal: 'Watch the hen house around the clock and warn the farmer early, without replacing the vet: the AI flags, a person decides.',
  },
  signals: {
    title: 'What the AI looks at',
    intro: 'The model relies on three families of signs, all visible to a camera. Each one alone can mislead; an alert fires when they add up.',
    items: [
      {
        title: 'Posture',
        text: 'A sick hen often hunches up with ruffled feathers, drooping wings, head tucked in or eyes closed. The model classifies the posture of every detected hen: normal or suspicious.',
        image: `${IMG}/poule-malade.webp`,
        imageAlt: 'Sick hen standing apart, feathers puffed up and tail down',
      },
      {
        title: 'Activity',
        text: 'Frame-by-frame tracking measures how long each hen stays still, whether it visits the feeder and drinker, and whether it moves away from the flock. A hen still for a few seconds is fine; still for an hour, it becomes suspicious.',
      },
      {
        title: 'Droppings',
        text: 'A camera films the manure belts or litter under the hens. A second model classifies how the droppings look. Colour and consistency are among the earliest signs of a digestive or infectious problem.',
        image: `${IMG}/fientes-litiere.webp`,
        imageAlt: 'Hen house litter covered with droppings',
      },
    ],
  },
  droppings: {
    title: 'Reading droppings: what the model learns to tell apart',
    intro: 'The model does not diagnose. It puts each patch of droppings into a category, and some categories trigger an alert for the vet to check.',
    colAspect: 'Appearance',
    colMeaning: 'What it can indicate',
    colAction: 'AI response',
    rows: [
      { tone: 'normal', aspect: 'Brown, formed, with a white cap', meaning: 'Normal dropping. The white part is uric acid, passed with the droppings.', action: 'No alert' },
      { tone: 'normal', aspect: 'Dark brown, pasty, strong smell (cecal droppings)', meaning: 'Normal when occasional: the ceca empty a few times a day.', action: 'No alert' },
      { tone: 'alert', aspect: 'Blood present', meaning: 'Often linked to coccidiosis, a parasitic disease of the gut.', action: 'Priority alert' },
      { tone: 'alert', aspect: 'Green', meaning: 'Can mean a hen has stopped eating, or an infectious disease such as Newcastle disease.', action: 'Alert' },
      { tone: 'watch', aspect: 'Very watery', meaning: 'Diarrhoea: heat, feed or infection.', action: 'Watch, alert if it persists' },
      { tone: 'watch', aspect: 'White and chalky, stuck to feathers', meaning: 'Can indicate a kidney problem or an infection.', action: 'Watch, alert if it persists' },
    ],
    note: 'These are general guidelines. The vet validates the categories used to train the model and makes the diagnosis.',
  },
  process: {
    title: 'How I build this AI, step by step',
    intro: 'The method matters more than the model. It is what makes the project reliable, and it is what I reuse in other fields.',
    steps: [
      { title: 'Scope it with the farmer and the vet', text: 'Before any code, we agree on the signs to watch, how many false alerts a day are acceptable, and how to reach the farmer. This scoping drives everything else.', output: 'List of signs, measurable goals, alert format' },
      { title: 'Collect images from the real farm', text: 'Cameras above the cages, feeders and droppings record the hen house at different times and in different light. A model trained on clean stock photos fails in a real building.', output: 'Several thousand images, morning, noon and evening' },
      { title: 'Label the images', text: 'On each image we draw a box around every hen, mark its posture, and classify the droppings. The vet validates the examples of sick hens: a model also learns the mistakes in its examples.', output: 'Labelled and validated dataset' },
      { title: 'Train the models', text: 'I start from an object detector already trained on millions of images and adapt it to hens (transfer learning). A second model classifies droppings. Images from the same day stay together in training or in testing, never split across both, so the results stay honest.', output: 'A hen detector, a posture classifier, a droppings classifier' },
      { title: 'Measure honestly', text: 'I test the models on days they have never seen. Two numbers matter: the share of sick hens found (recall) and the share of correct alerts (precision). Too many false alerts and the farmer stops reading them.', output: 'Recall, precision and confusion matrix on unseen days' },
      { title: 'Install on site, no internet needed', text: 'The model runs on a small Raspberry Pi-type computer wired to the cameras, inside the building. Images never leave the farm. Only the alert goes out to the phone, which works on a weak mobile network.', output: 'Standalone device, phone alerts' },
      { title: 'Monitor and improve', text: 'Every alert the farmer confirms or dismisses becomes a new example. I retrain the model regularly so it adapts to the building, the seasons and each new flock.', output: 'A model that improves with the farm' },
    ],
  },
  architecture: {
    title: "The system, from camera to the farmer's phone",
    nodes: [
      { title: 'Cameras', text: 'Above cages, feeders and droppings' },
      { title: 'Device in the building', text: 'Detection, tracking and classification, offline' },
      { title: 'Alert score', text: 'Posture, activity and droppings combined over time' },
      { title: "Farmer's phone", text: 'Photo, location in the building, sign observed' },
    ],
    alert: {
      app: 'Hen house alert',
      time: '2 min ago',
      title: 'Hen to watch, row 3, cage 12',
      body: 'Still for 1 h 10 min, ruffled feathers. Green droppings detected under the cage.',
      action: 'View photo',
    },
    alertCaption: 'Example alert (illustration)',
    stackTitle: 'Tech stack',
    stack: ['Python', 'PyTorch', 'OpenCV', 'Google Colab', 'Raspberry Pi', 'FastAPI', 'React Native', 'PostgreSQL'],
  },
  limits: {
    title: 'What this AI does not do',
    items: [
      'It does not diagnose: it flags an abnormal hen or abnormal droppings, and the vet decides.',
      'It only sees what the cameras film: a hen hidden behind others can be missed.',
      'It has to learn each new building: light, cages and breed all change the image.',
    ],
  },
  domains: {
    title: 'The same method for your business',
    intro: 'Scope, collect, label, train, measure, deploy, monitor: these steps work for any problem a camera or data can observe.',
    items: [
      { title: 'Agriculture', text: 'Spot cassava, cocoa or banana leaf diseases from a phone photo.' },
      { title: 'Livestock', text: 'Monitor cattle, pigs or fish: lameness, behaviour, mortality.' },
      { title: 'Manufacturing', text: 'Catch a defect on a production line before the part ships.' },
      { title: 'Retail', text: 'Count products on shelves or store visits, flag out-of-stock items.' },
      { title: 'Healthcare', text: 'Sort images or documents so teams handle urgent cases first.' },
      { title: 'Logistics', text: 'Read labels, count parcels, check a load from a camera.' },
    ],
  },
  cta: {
    title: 'Is there something you cannot watch around the clock?',
    text: 'Tell me about it: what you want to detect, the images or data you have, and where the system has to run. I will tell you whether AI can do it, with what data, and how we would go about it.',
    primary: 'Describe my project by email',
    secondary: 'Use the contact form',
    mailSubject: 'AI project: applying the method to my business',
    reassurance: 'I work remotely with businesses in the United States, Canada, Gabon, Côte d’Ivoire and France.',
  },
  credits: {
    title: 'Photo credits',
    text: 'Photos from Wikimedia Commons, licensed CC BY-SA 4.0. The detection boxes and the alert are illustrations added on top of these photos.',
    by: 'by',
  },
  blogLink: { text: 'Read the article (in French): how computer vision works in a hen house', href: '/blog/ia-detection-maladies-poules-pondeuses' },
  detections: DETECTIONS('Normal', 'To watch'),
}

export const projetPoules = { fr, en }
