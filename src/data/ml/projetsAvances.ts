import type { Projet } from "./types";

// Niveau 2 : trois projets qui reprennent des techniques utilisées en production.
export const projetsAvances: Projet[] = [
  {
    id: "projet-4",
    slug: "reperer-la-depense-suspecte",
    niveau: 2,
    numero: 4,
    title: "Repérez la dépense suspecte",
    accroche:
      "L'IA apprend vos habitudes et signale seule le prélèvement en double ou le montant anormal.",
    description:
      "Projet guidé : détectez les dépenses anormales d'un relevé bancaire avec Isolation Forest et scikit-learn. Prélèvement en double, montant inhabituel, abonnement qui augmente.",
    situation:
      "Un abonnement prélevé deux fois, un panier de courses à 400\u00a0€, un forfait qui double sans prévenir : sur un relevé de soixante lignes, ça passe inaperçu. Vous allez apprendre à une machine ce qui est normal pour vous, sans jamais lui dire ce qu'est une anomalie. C'est le principe des alertes de fraude de votre banque.",
    famille: "Apprentissage non supervisé (détection d'anomalies)",
    duree: "Environ 45 minutes",
    donnees: "Trois mois de relevé fabriqués par le code, dans lesquels vous cachez trois pièges",
    apprend: [
      "Fabriquer des données d'entraînement réalistes",
      "Inventer des caractéristiques qui parlent au modèle",
      "Utiliser Isolation Forest, sans aucune étiquette",
      "Faire expliquer au programme pourquoi une ligne est suspecte",
    ],
    etapes: [
      {
        title: "Fabriquer trois mois de relevé",
        explication:
          "On décrit des habitudes : pour chaque marchand, le montant habituel, de combien il varie, et combien de fois par mois on y passe. Le code tire ensuite trois mois de dépenses au hasard autour de ces habitudes. Les abonnements, eux, ne varient pas : leur variation vaut 0.",
        code: `import numpy as np
import pandas as pd

rng = np.random.default_rng(0)

# marchand : (montant habituel, variation, nombre de fois par mois)
habitudes = {
    "CB LIDL": (45, 8, 5),
    "CB BOULANGERIE PAUL": (6, 1.5, 6),
    "CB UBER EATS": (22, 4, 3),
    "CB TOTALENERGIES": (60, 6, 2),
    "CB PHARMACIE": (15, 4, 1),
    "PRLV NETFLIX": (13.49, 0, 1),
    "PRLV FREE MOBILE": (19.99, 0, 1),
    "PRLV EDF": (78.00, 0, 1),
    "PRLV NAVIGO": (88.80, 0, 1),
}

lignes = []
for mois in ["janvier", "février", "mars"]:
    for marchand, (montant, variation, fois) in habitudes.items():
        for _ in range(fois):
            lignes.append((mois, marchand, round(rng.normal(montant, variation), 2)))

releve = pd.DataFrame(lignes, columns=["mois", "marchand", "montant"])
print(len(releve), "lignes")   # 63 lignes
print(releve.head())`,
      },
      {
        title: "Cacher trois pièges",
        explication:
          "On glisse trois lignes anormales au milieu des autres, puis on mélange le tout. Le modèle ne saura jamais lesquelles : c'est à lui de les retrouver.",
        code: `pieges = pd.DataFrame([
    ("mars", "PRLV NETFLIX", 13.49),          # prélevé une deuxième fois
    ("mars", "CB LIDL", 412.60),              # neuf fois le panier habituel
    ("février", "PRLV FREE MOBILE", 39.99),   # le forfait a doublé
], columns=["mois", "marchand", "montant"])

releve = pd.concat([releve, pieges]).sample(frac=1, random_state=0).reset_index(drop=True)`,
      },
      {
        title: "Donner au modèle de quoi comparer",
        explication:
          "Un montant seul ne dit rien : 80 € est banal pour EDF, énorme pour la boulangerie. On calcule donc deux caractéristiques. L'écart : le montant divisé par le montant habituel chez ce marchand (1 veut dire « comme d'habitude »). Les répétitions : combien de fois la même ligne exacte apparaît dans le mois. Choisir ces caractéristiques est le vrai travail d'un data scientist.",
        code: `habituel = releve.groupby("marchand").montant.transform("median")
releve["ecart"] = releve.montant / habituel
releve["repetitions"] = releve.groupby(["mois", "marchand", "montant"]).montant.transform("count")

print(releve.sort_values("ecart").tail(3))`,
      },
      {
        title: "Laisser la machine apprendre ce qui est normal",
        explication:
          "Isolation Forest joue à isoler chaque ligne en posant des questions au hasard (« l'écart est-il supérieur à 3 ? »). Une ligne banale ressemble à beaucoup d'autres : il faut de nombreuses questions pour l'isoler. Une ligne étrange est seule dans son coin : deux ou trois questions suffisent. Moins il faut de questions, plus le score d'étrangeté est élevé. On ne lui donne ni seuil ni exemple de fraude.",
        code: `from sklearn.ensemble import IsolationForest

modele = IsolationForest(n_estimators=200, random_state=0)
modele.fit(releve[["ecart", "repetitions"]])

releve["etrangete"] = -modele.score_samples(releve[["ecart", "repetitions"]])`,
      },
      {
        title: "Lire les lignes les plus étranges",
        explication:
          "On trie le relevé de la ligne la plus étrange à la plus banale. Les pièges arrivent en tête : le panier à 412 €, les deux prélèvements Netflix, le forfait doublé. Juste derrière, le score retombe : ce sont de petites variations ordinaires.",
        code: `suspectes = releve.sort_values("etrangete", ascending=False).head(6)
print(suspectes[["mois", "marchand", "montant", "etrangete"]].round(2))`,
      },
      {
        title: "Expliquer pourquoi",
        explication:
          "Une alerte sans explication ne sert à rien. On ajoute une phrase à chaque ligne suspecte, à partir des deux caractéristiques. C'est ce que fait votre banque quand elle écrit « opération inhabituelle détectée ».",
        code: `def raison(ligne):
    if ligne.repetitions > 1:
        return f"prélevé {ligne.repetitions} fois le même mois"
    return f"{ligne.ecart:.1f} fois le montant habituel"

for _, ligne in suspectes.head(4).iterrows():
    print(f"{ligne.mois:8} {ligne.marchand:18} {ligne.montant:8.2f} €   {raison(ligne)}")`,
      },
    ],
    resultat:
      "Les quatre lignes en tête du classement sont bien les pièges : le panier à 412,60 € (8,7 fois le montant habituel), les deux prélèvements Netflix du même mois et le forfait passé à 39,99 €.",
    pieges: [
      "Les deux prélèvements Netflix de mars sortent tous les deux : le modèle voit un doublon, il ne peut pas savoir lequel est en trop.",
      "Un marchand vu une seule fois a toujours un écart de 1 : il n'a pas d'habitude à laquelle se comparer. Il faut plusieurs mois de relevé pour que le modèle soit utile.",
      "Une ligne étrange n'est pas forcément une fraude. Le modèle vous dit où regarder, c'est vous qui décidez.",
    ],
    plusLoin: [
      "Brancher votre vrai relevé : reprenez la dernière étape du projet 2 pour charger le CSV de votre banque, puis recalculez l'écart et les répétitions.",
      "Ajouter une caractéristique « jour du mois » pour repérer un prélèvement qui tombe à une date inhabituelle.",
    ],
  },
  {
    id: "projet-5",
    slug: "reconnaitre-un-son",
    niveau: 2,
    numero: 5,
    title: "Reconnaître un son",
    accroche:
      "L'IA écoute un enregistrement et dit si on frappe à la porte, si un chien aboie ou si le réveil sonne.",
    description:
      "Projet guidé : entraînez une IA à reconnaître des sons du quotidien (aboiement, porte, réveil, applaudissements) avec librosa et scikit-learn, puis testez-la avec vos propres enregistrements.",
    situation:
      "Une enceinte connectée qui entend la sonnette, un téléphone qui prévient une personne sourde que le chien aboie : derrière, il y a un modèle qui reconnaît des sons. Vous allez en entraîner un sur quatre bruits de la maison, puis le tester avec un enregistrement fait sur votre téléphone.",
    famille: "Apprentissage supervisé",
    duree: "Environ 1 heure",
    donnees: "160 enregistrements de 5 secondes, 40 par son, tirés de la collection publique ESC-50",
    apprend: [
      "Voir un son comme une image (le spectrogramme)",
      "Résumer chaque son en une « empreinte » de 40 nombres",
      "Lire un tableau de confusion pour savoir où le modèle se trompe",
      "Tester le modèle avec vos propres enregistrements",
    ],
    etapes: [
      {
        title: "Télécharger les sons",
        explication:
          "ESC-50 est une collection publique de 2 000 bruits classés en 50 catégories. On n'en garde que quatre, soit 160 enregistrements. Le téléchargement prend une à deux minutes.",
        code: `import os
import urllib.request
import pandas as pd

BASE = "https://raw.githubusercontent.com/karolpiczak/ESC-50/master/"
sons_voulus = {
    "dog": "Aboiement",
    "door_wood_knock": "On frappe à la porte",
    "clapping": "Applaudissements",
    "clock_alarm": "Réveil",
}

catalogue = pd.read_csv(BASE + "meta/esc50.csv")
catalogue = catalogue[catalogue.category.isin(sons_voulus)].reset_index(drop=True)
catalogue["etiquette"] = catalogue.category.map(sons_voulus)

os.makedirs("sons", exist_ok=True)
for fichier in catalogue.filename:
    if not os.path.exists("sons/" + fichier):
        urllib.request.urlretrieve(BASE + "audio/" + fichier, "sons/" + fichier)

print(catalogue.etiquette.value_counts())   # 40 enregistrements par son`,
      },
      {
        title: "Écouter et regarder un son",
        explication:
          "Un son est une vibration. On peut le dessiner : le temps de gauche à droite, les graves en bas, les aigus en haut, et une couleur vive là où le son est fort. Ce dessin s'appelle un spectrogramme. Changez le 0 par un autre numéro pour comparer : des coups à la porte font des barres verticales nettes, un réveil fait des lignes horizontales.",
        code: `import librosa
import librosa.display
import matplotlib.pyplot as plt
from IPython.display import Audio, display

numero = 0
son, frequence = librosa.load("sons/" + catalogue.filename[numero])
display(Audio(son, rate=frequence))   # un lecteur pour écouter

image = librosa.power_to_db(librosa.feature.melspectrogram(y=son, sr=frequence))
librosa.display.specshow(image, sr=frequence, x_axis="time", y_axis="mel")
plt.title(catalogue.etiquette[numero])
plt.show()`,
      },
      {
        title: "Résumer chaque son en 40 nombres",
        explication:
          "Le modèle a besoin de nombres, et du même nombre de nombres pour chaque son. On calcule 20 mesures du timbre (les MFCC, la méthode classique en reconnaissance vocale), puis on garde pour chacune sa moyenne et sa variation sur la durée de l'enregistrement. Chaque son devient une empreinte de 40 nombres.",
        code: `import numpy as np

def empreinte(chemin):
    son, frequence = librosa.load(chemin, sr=22050, duration=5)
    mfcc = librosa.feature.mfcc(y=son, sr=frequence, n_mfcc=20)
    return np.concatenate([mfcc.mean(axis=1), mfcc.std(axis=1)])

X = np.array([empreinte("sons/" + f) for f in catalogue.filename])
y = catalogue.etiquette
print(X.shape)   # (160, 40) : 160 sons, 40 nombres chacun`,
      },
      {
        title: "Entraîner, puis faire passer l'examen",
        explication:
          "On met de côté un quart des sons pour l'examen : le modèle ne les entendra pas pendant l'entraînement. Le modèle est une forêt aléatoire : 300 petits arbres de décision qui votent chacun pour un son, la majorité l'emporte.",
        code: `from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.25, stratify=y, random_state=0
)
modele = RandomForestClassifier(n_estimators=300, random_state=0)
modele.fit(X_train, y_train)

print(f"Précision : {modele.score(X_test, y_test):.0%}")`,
      },
      {
        title: "Regarder où il se trompe",
        explication:
          "La précision ne dit pas tout. Ce tableau croise le vrai son (en ligne) et la réponse du modèle (en colonne). Les bonnes réponses sont sur la diagonale. Tout ce qui est à côté est une confusion : vous verrez quels sons se ressemblent pour la machine.",
        code: `reponses = modele.predict(X_test)
print(pd.crosstab(y_test, reponses, rownames=["Vrai son"], colnames=["Réponse"]))`,
      },
      {
        title: "Tester avec votre propre son",
        explication:
          "Enregistrez quelques secondes avec le dictaphone de votre téléphone : frappez à une porte, applaudissez, faites sonner un réveil. Envoyez-vous le fichier, puis lancez ce bloc : un bouton apparaît pour le choisir. Le modèle donne sa certitude pour chacun des quatre sons.",
        code: `from google.colab import files

envoi = files.upload()
nom = list(envoi)[0]

probas = modele.predict_proba([empreinte(nom)])[0]
for etiquette, p in sorted(zip(modele.classes_, probas), key=lambda x: -x[1]):
    print(f"{etiquette:22} {p:.0%}")`,
      },
    ],
    resultat: "Sur les 40 sons de l'examen, le modèle en reconnaît environ 36, soit 9 sur 10. Les coups à la porte sont les mieux reconnus ; les applaudissements sont parfois pris pour un aboiement.",
    pieges: [
      "Le modèle ne connaît que quatre sons. Une voix ou de la musique sera quand même rangée dans l'un des quatre : regardez la certitude, elle sera basse.",
      "Un enregistrement de téléphone est plus bruité que ceux de la collection. Si le modèle hésite, enregistrez plus près, dans une pièce calme, pendant 3 à 5 secondes.",
      "Les formats .wav, .mp3 et .m4a sont lus. Si un fichier est refusé, convertissez-le en .mp3 ou .wav.",
    ],
    plusLoin: [
      "Ajouter un cinquième son parmi les 50 de la collection : « rain », « crying_baby », « glass_breaking »… en complétant le dictionnaire de l'étape 1.",
      "Ajouter vos propres enregistrements à l'entraînement pour que le modèle s'habitue au micro de votre téléphone.",
    ],
  },
  {
    id: "projet-6",
    slug: "interroger-ses-documents",
    niveau: 2,
    numero: 6,
    title: "Interrogez vos documents",
    accroche:
      "Vous déposez un PDF, vous posez une question, l'IA retrouve le passage qui répond, même avec d'autres mots.",
    description:
      "Projet guidé : construisez un moteur de recherche qui comprend le sens de vos questions dans vos propres PDF, avec les embeddings et sentence-transformers. La brique de base des assistants comme ChatGPT.",
    situation:
      "Un contrat de quarante pages, la notice du lave-linge, un cours entier : la réponse est dedans, mais Ctrl+F ne trouve rien parce que vous ne cherchez pas le bon mot. Vous allez construire une recherche qui comprend le sens : vous demandez « puis-je changer d'avis ? », elle retrouve le paragraphe sur le délai de rétractation. C'est la première moitié de ce que fait un assistant comme ChatGPT quand il répond à partir de vos fichiers.",
    famille: "Embeddings (représentation du sens)",
    duree: "Environ 45 minutes",
    donnees: "Un PDF à vous, qui contient du texte : contrat, notice, cours, règlement",
    apprend: [
      "Extraire le texte d'un PDF, page par page",
      "Découper un long texte en passages",
      "Transformer une phrase en vecteur de sens (embedding)",
      "Mesurer la proximité entre une question et un passage",
    ],
    etapes: [
      {
        title: "Charger votre PDF",
        explication:
          "Lancez le bloc : un bouton apparaît pour choisir un PDF sur votre ordinateur. Le code lit ensuite le texte de chaque page. Prenez un vrai PDF de texte : une page scannée est une photo, il n'y a rien à lire dedans.",
        code: `!pip install -q pypdf sentence-transformers

from google.colab import files
from pypdf import PdfReader

envoi = files.upload()
nom = list(envoi)[0]

pages = [page.extract_text() or "" for page in PdfReader(nom).pages]
print(len(pages), "pages lues")`,
      },
      {
        title: "Découper en passages",
        explication:
          "Une page entière parle de trop de choses à la fois. On la découpe en passages de trois phrases, qui se chevauchent d'une phrase pour ne pas couper une idée en deux. On garde pour chacun son numéro de page : il servira à citer la source.",
        code: `import re

passages = []   # (numéro de page, texte)
for numero, texte in enumerate(pages, start=1):
    phrases = re.split(r"(?<=[.!?])\\s+", " ".join(texte.split()))
    for i in range(0, len(phrases), 2):
        bloc = " ".join(phrases[i:i + 3])
        if len(bloc) > 40:
            passages.append((numero, bloc))

print(len(passages), "passages")
print(passages[0])`,
      },
      {
        title: "Transformer chaque passage en vecteur de sens",
        explication:
          "Le modèle transforme un texte en une liste de 384 nombres, appelée embedding. Deux textes qui veulent dire la même chose reçoivent des listes proches, même s'ils n'ont aucun mot en commun. Ce modèle a été entraîné sur une cinquantaine de langues, dont le français. Le premier lancement le télécharge, comptez une minute.",
        code: `from sentence_transformers import SentenceTransformer

modele = SentenceTransformer("paraphrase-multilingual-MiniLM-L12-v2")
vecteurs = modele.encode([texte for _, texte in passages], normalize_embeddings=True)
print(vecteurs.shape)   # (nombre de passages, 384)`,
      },
      {
        title: "Poser une question",
        explication:
          "La question est transformée en vecteur elle aussi. On calcule sa proximité avec chaque passage (un nombre entre -1 et 1, plus il est haut, plus le sens est proche) et on affiche les trois meilleurs, avec leur page. Remplacez la question par une vraie question sur votre document.",
        code: `def chercher(question, combien=3):
    q = modele.encode([question], normalize_embeddings=True)[0]
    scores = vecteurs @ q   # proximité entre la question et chaque passage
    for i in scores.argsort()[::-1][:combien]:
        page, texte = passages[i]
        print(f"Page {page}, proximité {scores[i]:.2f}")
        print(texte, "\\n")

chercher("Combien de temps ai-je pour me rétracter ?")`,
      },
      {
        title: "Vérifier qu'elle comprend le sens",
        explication:
          "Le vrai test : reposez la même question avec des mots qui ne figurent pas dans le document. Si le bon passage revient en tête, c'est que la recherche s'appuie sur le sens et pas sur les mots. Essayez aussi une question hors sujet : la proximité doit chuter.",
        code: `chercher("Puis-je renvoyer l'article si je change d'avis ?")
chercher("Quelle est la capitale de l'Australie ?")`,
      },
    ],
    resultat:
      "Une fonction chercher() qui, pour n'importe quelle question en français, affiche les trois passages de votre PDF les plus proches par le sens, avec leur numéro de page.",
    pieges: [
      "« 0 passages » ou des passages vides : votre PDF est un scan. Essayez avec un PDF dont vous pouvez sélectionner le texte à la souris.",
      "La recherche renvoie toujours trois passages, même si la réponse n'est pas dans le document. Fiez-vous à la proximité : comparez-la à celle d'une question hors sujet.",
      "Les tableaux et les colonnes sortent parfois dans le désordre : l'extraction de texte d'un PDF n'est jamais parfaite.",
    ],
    plusLoin: [
      "Charger plusieurs PDF à la fois et afficher le nom du fichier à côté du numéro de page.",
      "Donner la question et les trois passages à un modèle de langage pour qu'il rédige la réponse : c'est la technique appelée RAG, celle des assistants d'entreprise.",
    ],
  },
];
