// Déploiement : mettre le modèle du projet 2 en ligne, sans rien installer
export const deploiement = {
  etapes: [
    {
      title: "Enregistrer le modèle dans un fichier",
      explication:
        "Le modèle entraîné n'existe que dans la mémoire de Colab : il disparaît quand la page se ferme. On l'enregistre donc dans un fichier, comme on enregistre un document. Lancez ce bloc à la fin du projet 2 : le fichier se télécharge sur votre ordinateur. La dernière ligne affiche la version de scikit-learn : notez-la, elle servira à l'étape 5.",
      code: `import joblib
import sklearn
from google.colab import files

joblib.dump(modele, "modele_depenses.joblib")
files.download("modele_depenses.joblib")

print("Version de scikit-learn :", sklearn.__version__)`,
    },
    {
      title: "Lui donner une vraie interface",
      explication:
        "Personne n'a envie de lire du code pour utiliser votre IA. Gradio fabrique une petite page web à partir d'une simple fonction : une case où taper le libellé, et la réponse du modèle avec son niveau de certitude pour chaque catégorie. Lancez le bloc : la page s'affiche directement dans Colab.",
      code: `!pip install -q gradio
import gradio as gr

def ranger(libelle):
    probas = modele.predict_proba([libelle])[0]
    return {categorie: float(p) for categorie, p in zip(modele.classes_, probas)}

demo = gr.Interface(
    fn=ranger,
    inputs=gr.Textbox(label="Libellé de la ligne de relevé"),
    outputs=gr.Label(num_top_classes=3, label="Catégorie"),
    title="Où passe mon argent ?",
    examples=["CB LIDL 2304 PARIS", "PRLV NETFLIX.COM", "CB PHARMACIE DU CENTRE"],
)
demo.launch(share=True)`,
    },
    {
      title: "Partager un premier lien",
      explication:
        "Grâce à share=True, Gradio affiche aussi un lien public qui se termine par gradio.live. Envoyez-le à un ami : il peut tester votre IA depuis son téléphone. Ce lien est temporaire : il s'arrête dès que vous fermez Colab. Pour un lien permanent, passez à l'étape suivante.",
    },
    {
      title: "Écrire le fichier app.py",
      explication:
        "Pour que l'IA reste en ligne tout le temps, on la confie à Hugging Face Spaces, un hébergeur gratuit fait pour ça. Il a besoin de trois fichiers. Le premier, vous l'avez déjà : modele_depenses.joblib. Le deuxième s'appelle app.py : c'est l'interface de l'étape 2, qui charge cette fois le modèle depuis le fichier. Copiez ce bloc, vous le collerez à l'étape 6.",
      code: `import gradio as gr
import joblib

modele = joblib.load("modele_depenses.joblib")

def ranger(libelle):
    probas = modele.predict_proba([libelle])[0]
    return {categorie: float(p) for categorie, p in zip(modele.classes_, probas)}

gr.Interface(
    fn=ranger,
    inputs=gr.Textbox(label="Libellé de la ligne de relevé"),
    outputs=gr.Label(num_top_classes=3, label="Catégorie"),
    title="Où passe mon argent ?",
    examples=["CB LIDL 2304 PARIS", "PRLV NETFLIX.COM", "CB PHARMACIE DU CENTRE"],
).launch()`,
    },
    {
      title: "Écrire le fichier requirements.txt",
      explication:
        "Le troisième fichier dit à Hugging Face quels outils installer. Remplacez 1.6.1 par la version notée à l'étape 1 : si elle est différente, le modèle refusera de se charger.",
      code: `scikit-learn==1.6.1
joblib`,
    },
    {
      title: "Mettre en ligne sur Hugging Face Spaces",
      explication:
        "Tout se fait dans le navigateur. Créez un compte gratuit sur huggingface.co, puis cliquez sur «\u00a0New Space\u00a0». Donnez-lui un nom, choisissez Gradio comme SDK et le matériel gratuit «\u00a0CPU basic\u00a0». Dans l'onglet «\u00a0Files\u00a0», cliquez sur «\u00a0Add file\u00a0» puis «\u00a0Create a new file\u00a0» pour créer app.py et requirements.txt en collant les blocs des étapes 4 et 5, puis «\u00a0Upload files\u00a0» pour déposer modele_depenses.joblib. Le site se construit en une à deux minutes. Votre IA a maintenant une adresse permanente, du type huggingface.co/spaces/votre-nom/ou-passe-mon-argent.",
    },
  ],
  resultat:
    "Une page web publique où n'importe qui tape une ligne de relevé et voit la catégorie proposée, avec le niveau de certitude du modèle. Sans serveur à louer, sans carte bancaire.",
  pieges: [
    "Le Space affiche «\u00a0Runtime error\u00a0» : ouvrez l'onglet «\u00a0Logs\u00a0», la dernière ligne rouge dit ce qui manque. Le plus souvent, c'est une version de scikit-learn différente de celle de Colab dans requirements.txt.",
    "Le fichier doit s'appeler exactement app.py et être à la racine du Space, pas dans un dossier.",
    "Après deux jours sans visite, un Space gratuit se met en veille. Il se réveille tout seul au visiteur suivant, en une trentaine de secondes.",
    "Un Space public est visible de tous. N'y mettez jamais votre vrai relevé bancaire : entraînez le modèle avec des exemples, ou passez le Space en privé.",
  ],
  autresProjets: [
    "Projet 1, chat ou chien : enregistrez le modèle avec modele.save(\"chat_chien.keras\"), utilisez gr.Image(type=\"pil\") comme entrée dans app.py et écrivez tensorflow dans requirements.txt.",
    "Projet 3, le frigo : enregistrez l'encodeur, les voisins et les recettes avec joblib, puis proposez les ingrédients sous forme de cases à cocher avec gr.CheckboxGroup. Plus de faute d'orthographe possible.",
    "Projet 5, les sons : enregistrez le modèle avec joblib, recopiez la fonction empreinte dans app.py, utilisez gr.Audio(type=\"filepath\") comme entrée et écrivez librosa et scikit-learn dans requirements.txt. Vos visiteurs enregistrent le son directement depuis leur micro.",
    "Projet 6, les documents : utilisez gr.File pour le PDF et gr.Textbox pour la question, et écrivez pypdf et sentence-transformers dans requirements.txt.",
  ],
};
