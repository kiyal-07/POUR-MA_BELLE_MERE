const annee = 2026;

const calendrier = document.getElementById("calendrier");
const messageFinal = document.getElementById("messageFinal");
const maintenant = new Date();
const jourFinal = new Date(annee, 11, 25);
const nouvelAn = new Date(annee + 1, 0, 1);

const dateDuJour = new Date(
  maintenant.getFullYear(),
  maintenant.getMonth(),
  maintenant.getDate(),
);
const modal = document.getElementById("modal");
const texteMessage = document.getElementById("texte-message");
const boutonFermer = document.getElementById("fermer");

const messages = [
  "Chère belle-mère ☀️ On m'a dit que tu voulais un calendrier « de force ». Le voici : 24 petits mots, remplis de conseils et d'encouragements, à ouvrir un par jour. Prépare-toi, je vais te bombarder de bons conseils. 😄 — Vasy",

  "Conseil n°1 : les journées d'école passent mieux quand on est organisée. Prends dix minutes ce soir pour préparer ton sac et noter les devoirs du lendemain. Ta version de demain te dira merci. 🎒",

  "Révise un peu chaque jour plutôt que tout la veille. Vingt minutes par jour valent mieux que trois heures de panique avant l'interro. Ton cerveau adore les petites habitudes. 📚",

  "Tes bestos, c'est un trésor. Prends-en soin : un message, une blague, un « ça va ? » sincère. Les vraies amitiés se construisent avec de petits gestes, pas avec de grands discours. 💛",

  "Choisis des amis qui te tirent vers le haut. Si quelqu'un te rabaisse souvent, ce n'est pas un vrai bestos, même s'il fait rire. Tu mérites des gens qui te respectent et qui t'encouragent.",

  "Dors assez. Vraiment. Un cerveau fatigué retient moins et s'énerve plus. Éteins l'écran un peu plus tôt ce soir : tu te réveilleras plus lumineuse. 😴",

  "Sur les réseaux, ne partage jamais tes mots de passe, et réfléchis avant d'envoyer une photo ou un message que tu ne voudrais pas voir circuler. Internet n'oublie rien. Si quelque chose te met mal à l'aise, parles-en à un adulte de confiance. 🔐",

  "Quand tu ne comprends pas un cours, ne reste pas bloquée : pose la question à un prof, à un bestos, à quelqu'un de ta famille. Poser des questions, ce n'est pas être nulle, c'est être maligne. 🙋",

  "Les comparaisons sur les réseaux sont souvent truquées : filtres, bons angles, vies arrangées. Tu vaux mieux que ces vitrines. Aujourd'hui, compare-toi seulement à toi d'hier.",

  "Un conseil tout simple : bois de l'eau, mange vraiment à midi et bouge un peu. Une tête qui va bien commence par un corps qui va bien. 💧",

  "Fais-toi une liste de trois petits objectifs pour la semaine. Pas dix, trois. Quand tu les coches, tu te sens comme une championne, et ça donne de l'énergie pour la suite. ✅",

  "Mi-parcours ! Douze jours, douze conseils. Retiens-en au moins un et applique-le dès aujourd'hui. Pas besoin de tout faire : un seul changement vaut mieux que cent bonnes résolutions oubliées.",

  "Tu as le droit de dire non : à une sortie qui ne te dit rien, à une idée un peu risquée, à quelqu'un qui insiste. Un « non » poli et sûr de toi, c'est de la force. Et les vrais amis le respectent. 🙅",

  "Quand tu rates une note ou un exposé, ne te dis pas « je suis nulle ». Dis-toi « qu'est-ce que je change la prochaine fois ? ». C'est la phrase des gens qui progressent. 📈",

  "Écris dans un carnet chaque soir : une chose réussie, une chose apprise, une chose à améliorer. En deux minutes, tu gardes la trace de tes progrès. Dans un an, tu seras bluffée.",

  "Quand une émotion est trop forte, respire lentement : inspire quatre secondes, expire six secondes, cinq fois. Ça calme le cœur et la tête. Et tu peux toujours en parler à quelqu'un de confiance. 🌬️",

  "Prends soin de ta sensibilité : ce n'est pas une faiblesse, mais ça se protège. Entoure-toi de gens bienveillants, évite ceux qui se moquent, et accorde-toi des moments tranquilles. 🌷",

  "Lire quinze minutes par jour (un roman, un manga, un magazine) améliore ton vocabulaire, ta concentration et ton imagination. Choisis ce que tu aimes : c'est ça, le secret. 📖",

  "Les mauvais jours arrivent à tout le monde. Quand c'est le cas : un chocolat chaud, une musique douce, un message à un bestos. Demain, on recommence avec le sourire. 🍫",

  "Pense à ton avenir sans pression : qu'est-ce qui te passionne ? Un métier, une matière, un talent caché ? Écris trois idées. Tu n'as pas à décider maintenant, juste à explorer. 🌍",

  "Respecte-toi dans les petites choses : tes limites, ton temps, tes envies. Celle qui se respecte apprend aux autres à la respecter. Ce conseil vaut de l'or. ✨",

  "Dans quelques jours, c'est la fin de l'année. Écris trois choses que tu voudrais faire l'année prochaine : une pour l'école, une pour toi, une pour tes proches. Garde-les comme un petit trésor.",

  "Merci pour les appels et pour les moments de fou rire pendant les vacances. Ils ont fait de belles journées, et j'espère qu'il y en aura beaucoup d'autres. Continue d'être cette Kelly joyeuse et sensible. 😄",

  "C'est le dernier petit mot ! Chère belle-mère, je te promets de faire de mon mieux pour rendre ta nièce heureuse, car je l'aime. Et je te souhaite d'être entourée de gens vrais, qui te respectent et te tirent vers le haut. Continue de briller, Kelly. ☀️ — Vasy",
];

const boosts = [
  "Dix minutes de révision aujourd'hui, c'est dix minutes de stress en moins demain.",
  "Bois un grand verre d'eau. Voilà, c'est déjà un boost. 💧",
  "Ne compare pas ta vie au meilleur moment des autres.",
  "Un bestos sincère vaut mieux que dix faux amis.",
  "Si tu ne comprends pas, demande. Ça rend plus maligne.",
  "Respire : quatre secondes pour inspirer, six pour expirer. Recommence.",
  "Tu as le droit de dire non, poliment et sans stress.",
  "Une erreur, c'est une leçon déguisée.",
  "Garde ton sourire, il fait des miracles. ☀️",
  "Pose ton téléphone dix minutes. Ton cerveau te remerciera.",
  "Écris une chose dont tu es fière aujourd'hui.",
  "Dors bien ce soir : c'est le meilleur des conseils.",
];

const boost = document.getElementById("boost");
const phraseBoost = document.getElementById("phrase-boost");
let dernierIndice = -1;
boost.addEventListener("click", function () {
  let indice;
  do {
    indice = Math.floor(Math.random() * boosts.length);
  } while (indice === dernierIndice);
  dernierIndice = indice;
  phraseBoost.textContent = boosts[indice];
});

for (let i = 1; i <= 24; i++) {
  const caseJour = document.createElement("div");

  caseJour.className = "caseJour";
  caseJour.textContent = i;
  calendrier.appendChild(caseJour);

  let dateCase = new Date(annee, 11, i);
  let estOuverte = maintenant >= dateCase;

  if (!estOuverte) {
    caseJour.classList.add("verrouillage");
  }
  caseJour.addEventListener("click", function () {
    let message;
    if (estOuverte) {
      message = messages[i - 1] || "Un message t'attend, reviens bientôt.";
    } else {
      message =
        "Pas encore, Kelly ☀️\nLe conseil de ce jour arrive à sa date, patience !";
    }

    texteMessage.textContent = message;
    modal.classList.add("visible");
  });
}
modal.addEventListener("click", function (event) {
  if (event.target === modal) {
    modal.classList.remove("visible");
  }
});
boutonFermer.addEventListener("click", function () {
  modal.classList.remove("visible");
});
if (dateDuJour.getTime() === jourFinal.getTime()) {
  messageFinal.textContent =
    "Joyeuses fêtes, Kelly ✨\n\nAujourd'hui, il n'y a rien à ouvrir, seulement à garder : retiens au moins un conseil et applique-le. Entoure-toi de tes bestos, prends soin de toi, et continue de briller. ☀️\n\n— Vasy";
} else if (dateDuJour > jourFinal && dateDuJour < nouvelAn) {
  messageFinal.textContent =
    "Les fêtes continuent, et les conseils restent.\n\nToutes les cases sont ouvertes : relis celui dont tu as besoin, autant de fois que tu veux. ☀️";
} else if (dateDuJour >= nouvelAn) {
  messageFinal.textContent =
    "Une nouvelle année commence, Kelly !\n\nJe te la souhaite pleine de rires, de bons résultats et de belles surprises. Continue d'être toi.\n\nBonne année ! 🎉\n\n— Vasy";
} else {
  messageFinal.textContent = "Un petit conseil t'attend chaque jour. ☀️";
}
