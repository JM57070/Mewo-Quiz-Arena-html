// script/questions.js  (ES module)
export const questionsNiveau1 = [
  { numero:1, intitule:"Ta série Netflix du moment, c'est plutôt… ?", choix:[
    { lettre:'A', libelle:"Mr. Robot, Black Mirror, Silicon Valley", poleTag:'info' },
    { lettre:'B', libelle:"Grey's Anatomy, Urgences, Scrubs", poleTag:'sante' },
    { lettre:'C', libelle:"Suits, How to Get Away with Murder", poleTag:'juridique' },
    { lettre:'D', libelle:"Call the Midwife, Super Nanny, Instinct Animal", poleTag:'service' }
  ]},
  { numero:2, intitule:"Dans un escape room, tu incarnes naturellement…", choix:[
    { lettre:'A', libelle:"Celui/celle qui déchiffre les codes", poleTag:'info' },
    { lettre:'B', libelle:"Celui/celle qui prend soin du groupe", poleTag:'sante' },
    { lettre:'C', libelle:"Celui/celle qui vérifie les contraintes", poleTag:'juridique' },
    { lettre:'D', libelle:"Celui/celle qui motive et anime", poleTag:'service' }
  ]},
  { numero:3, intitule:"Tu vois quelqu'un tomber et saigner abondamment. Ton réflexe ?", choix:[
    { lettre:'A', libelle:"Approcher et appliquer les gestes de premiers secours", poleTag:'sante' },
    { lettre:'B', libelle:"Appeler et guider à distance", poleTag:'info' },
    { lettre:'C', libelle:"Organiser les témoins et coordonner", poleTag:'juridique' },
    { lettre:'D', libelle:"Rester pour soutenir émotionnellement", poleTag:'service' }
  ]},
  { numero:4, intitule:"Tu vois quelqu’un se faire traiter injustement. Ta réaction ?", choix:[
    { lettre:'A', libelle:"Citer le règlement/la loi", poleTag:'juridique' },
    { lettre:'B', libelle:"Prendre la parole pour défendre", poleTag:'juridique' },
    { lettre:'C', libelle:"Trouver une solution technique ou pratique", poleTag:'info' },
    { lettre:'D', libelle:"Soutenir la personne", poleTag:'sante' }
  ]},
  { numero:5, intitule:"Ton lieu de travail idéal ressemble à…", choix:[
    { lettre:'A', libelle:"Labo tech, écrans, code", poleTag:'info' },
    { lettre:'B', libelle:"Clinique/cabinet de soin", poleTag:'sante' },
    { lettre:'C', libelle:"Open space vivant", poleTag:'service' },
    { lettre:'D', libelle:"Bureau sobre, dossiers, règles", poleTag:'juridique' }
  ]}
];

// N2 : 5 jeux (pôle) × 5 questions A/B
export const questionsN2 = {
  info: [
    { numero:6, intitule:"Deux missions au choix…", choix:[{lettre:'A',libelle:'Configurer & sécuriser un serveur'}, {lettre:'B',libelle:'Coder une nouvelle fonctionnalité'}] },
    { numero:7, intitule:"Système qui ralentit…",    choix:[{lettre:'A',libelle:'Analyser logs réseau / équipements'}, {lettre:'B',libelle:'Optimiser le code et les requêtes'}] },
    { numero:8, intitule:"Projet libre de la semaine…", choix:[{lettre:'A',libelle:'Sécuriser réseau / pare‑feux'}, {lettre:'B',libelle:'Développer un outil interne'}] },
    { numero:9, intitule:"Dans 3 ans, tu te vois…",  choix:[{lettre:'A',libelle:'Gérer l’infrastructure / sécurité'}, {lettre:'B',libelle:'Créer des applications'}] },
    { numero:10,intitule:"Ce qui te motive le plus…", choix:[{lettre:'A',libelle:'Fiabilité & sécurité des systèmes'}, {lettre:'B',libelle:'Créer quelque chose de nouveau'}] }
  ],
  sante: [
    { numero:6, intitule:"Deux univers au choix…", choix:[{lettre:'A',libelle:'Au chevet des patients'}, {lettre:'B',libelle:'Consultations spécialisées'}] },
    { numero:7, intitule:"Ce qui t’attire…",       choix:[{lettre:'A',libelle:'Présence humaine au quotidien'}, {lettre:'B',libelle:'Expertise scientifique'}] },
    { numero:8, intitule:"Une personne âgée s’alimente mal…", choix:[{lettre:'A',libelle:'Rassurer & aider concrètement'}, {lettre:'B',libelle:'Plan nutritionnel personnalisé'}] },
    { numero:9, intitule:"Dans 3 ans on te reconnaît pour…",  choix:[{lettre:'A',libelle:'Ta présence / soutien'}, {lettre:'B',libelle:'Ton expertise'}] },
    { numero:10,intitule:"Ton quotidien idéal…",             choix:[{lettre:'A',libelle:'Soin / accueil & dossiers'}, {lettre:'B',libelle:'Recevoir / analyser / proposer'}] }
  ],
  animal: [
    { numero:6, intitule:"Choisis ton pôle…",    choix:[{lettre:'A',libelle:'Soins cliniques'}, {lettre:'B',libelle:'Accueil / gestion'}] },
    { numero:7, intitule:"Arrivée en urgence…",  choix:[{lettre:'A',libelle:'Assister le vétérinaire'}, {lettre:'B',libelle:'Accueillir / coordonner'}] },
    { numero:8, intitule:"Ta journée idéale…",   choix:[{lettre:'A',libelle:'Bloc / salle de soin'}, {lettre:'B',libelle:'Accueil / gestion'}] },
    { numero:9, intitule:"Compétence cible…",    choix:[{lettre:'A',libelle:'Gestes techniques'}, {lettre:'B',libelle:'Gestion de structure'}] },
    { numero:10,intitule:"Ta fierté…",           choix:[{lettre:'A',libelle:'Bras droit du vétérinaire'}, {lettre:'B',libelle:'Structure qui tourne'}] }
  ],
  juridique: [
    { numero:6, intitule:"Première tâche…",      choix:[{lettre:'A',libelle:'Rédiger / constituer un dossier'}, {lettre:'B',libelle:'Accueil, information & conseil'}] },
    { numero:7, intitule:"Ce qui t’attire…",     choix:[{lettre:'A',libelle:'Textes / procédures rigoureuses'}, {lettre:'B',libelle:'Relation / pédagogie du droit'}] },
    { numero:8, intitule:"Dossier complexe…",    choix:[{lettre:'A',libelle:'Analyse structurée & rédaction'}, {lettre:'B',libelle:'Comprendre la situation humaine'}] },
    { numero:9, intitule:"On te reconnaît pour…",choix:[{lettre:'A',libelle:'Rigueur documentaire'}, {lettre:'B',libelle:'Qualité du conseil client'}] },
    { numero:10,intitule:"Ta peur pro…",         choix:[{lettre:'A',libelle:'Erreur d’acte / délai'}, {lettre:'B',libelle:'Ne pas rassurer un client'}] }
  ],
  service: [
    { numero:6, intitule:"Le lieu qui t’attire…", choix:[{lettre:'A',libelle:'Crèche 0–3 ans'}, {lettre:'B',libelle:'Centre de loisirs 3–12 ans'}] },
    { numero:7, intitule:"Ce qui te donne de l’énergie…", choix:[{lettre:'A',libelle:'Sécurité affective / éveil'}, {lettre:'B',libelle:'Activités / groupe / projets'}] },
    { numero:8, intitule:"Journée difficile…",   choix:[{lettre:'A',libelle:'Bébé inconsolable'}, {lettre:'B',libelle:'Groupe désordonné'}] },
    { numero:9, intitule:"Rôle idéal…",          choix:[{lettre:'A',libelle:'Repère affectif'}, {lettre:'B',libelle:'Animateur d’activités'}] },
    { numero:10,intitule:"Ce que tu veux apporter…", choix:[{lettre:'A',libelle:'Sécurité, éveil sensoriel'}, {lettre:'B',libelle:'Découverte, jeu, socialisation'}] }
  ]
};

// N3 : 7 jeux × 5 A/B
export const questionsN3 = {
  info_terrain: [
    { numero:11,intitule:"Panne réseau critique, réflexe ?", choix:[{lettre:'A',libelle:'Dépanner immédiatement sur place'}, {lettre:'B',libelle:'Analyser la cause profonde'}] },
    { numero:12,intitule:"Après ta formation, tu veux…",     choix:[{lettre:'A',libelle:'Être opérationnel (Bac/BTS)'}, {lettre:'B',libelle:'Poursuivre (Licence/Master)'}] },
    { numero:13,intitule:"Mission favorite…",                choix:[{lettre:'A',libelle:'Helpdesk / déploiement'}, {lettre:'B',libelle:'Architecture / sécurité'}] },
    { numero:14,intitule:"Dans 5 ans, être reconnu comme…",  choix:[{lettre:'A',libelle:'Technicien fiable'}, {lettre:'B',libelle:'Expert cybersécurité'}] },
    { numero:15,intitule:"Au quotidien…",                    choix:[{lettre:'A',libelle:'Polyvalence / réactivité'}, {lettre:'B',libelle:'Spécialisation poussée'}] }
  ],
  info_dev: [
    { numero:11,intitule:"Approche projet dev…",             choix:[{lettre:'A',libelle:'Livrer du code rapidement'}, {lettre:'B',libelle:'Concevoir l’architecture avant'}] },
    { numero:12,intitule:"Formation qui te correspond…",     choix:[{lettre:'A',libelle:'BTS/Licence dev'}, {lettre:'B',libelle:'Master architecte'}] },
    { numero:13,intitule:"Rôle idéal en équipe…",            choix:[{lettre:'A',libelle:'Développeur full stack'}, {lettre:'B',libelle:'Lead tech / Architecte'}] },
    { numero:14,intitule:"Projet qui te passionne…",         choix:[{lettre:'A',libelle:'App web/mobile utile'}, {lettre:'B',libelle:'Système distribué / microservices'}] },
    { numero:15,intitule:"Dans 5 ans…",                      choix:[{lettre:'A',libelle:'Développeur confirmé'}, {lettre:'B',libelle:'Expert / futur CTO'}] }
  ],
  sante_contact: [
    { numero:11,intitule:"Le matin tu préfères…",            choix:[{lettre:'A',libelle:'Soins d’hygiène & confort'}, {lettre:'B',libelle:'Accueil / dossiers'}] },
    { numero:12,intitule:"Ce qui te valorise…",              choix:[{lettre:'A',libelle:'Merci après aide directe'}, {lettre:'B',libelle:'Salle d’attente fluide'}] },
    { numero:13,intitule:"Situation difficile…",             choix:[{lettre:'A',libelle:'Patient qui souffre'}, {lettre:'B',libelle:'Double réservation / stress'}] },
    { numero:14,intitule:"Ambiance préférée…",               choix:[{lettre:'A',libelle:'Toujours en mouvement'}, {lettre:'B',libelle:'Poste accueil/ordinateur'}] },
    { numero:15,intitule:"À maîtriser dans 2 ans…",          choix:[{lettre:'A',libelle:'Gestes de soins'}, {lettre:'B',libelle:'Logiciels médicaux / facturation'}] }
  ],
  sante_expertise: [
    { numero:11,intitule:"Passion santé…",                   choix:[{lettre:'A',libelle:'Nutrition / diététique'}, {lettre:'B',libelle:'Vision / optique'}] },
    { numero:12,intitule:"Type de consultation…",            choix:[{lettre:'A',libelle:'Bilan nutritionnel'}, {lettre:'B',libelle:'Examen de vue / adaptation'}] },
    { numero:13,intitule:"Contexte préféré…",                choix:[{lettre:'A',libelle:'Hôpital / cabinet diété'}, {lettre:'B',libelle:'Magasin d’optique / cabinet'}] },
    { numero:14,intitule:"Ce qui te plaît…",                 choix:[{lettre:'A',libelle:'Voir quelqu’un retrouver énergie'}, {lettre:'B',libelle:'Découvrir la clarté du monde'}] },
    { numero:15,intitule:"À approfondir…",                   choix:[{lettre:'A',libelle:'Biochimie nutritionnelle'}, {lettre:'B',libelle:'Anatomie oculaire / optique'}] }
  ],
  animal: [
    { numero:11,intitule:"Quotidien idéal…",                 choix:[{lettre:'A',libelle:'Salle de soin / bloc'}, {lettre:'B',libelle:'Accueil / coordination'}] },
    { numero:12,intitule:"Apprendre surtout…",               choix:[{lettre:'A',libelle:'Gestes techniques'}, {lettre:'B',libelle:'Gestion de structure'}] },
    { numero:13,intitule:"Situation excitante…",             choix:[{lettre:'A',libelle:'Urgence vétérinaire'}, {lettre:'B',libelle:'Structure fluide et sereine'}] },
    { numero:14,intitule:"On te reconnaît pour…",            choix:[{lettre:'A',libelle:'Précision des gestes'}, {lettre:'B',libelle:'Organisation / satisfaction'}] },
    { numero:15,intitule:"Satisfaction ultime…",             choix:[{lettre:'A',libelle:'Animal qui guérit'}, {lettre:'B',libelle:'Structure bien organisée'}] }
  ],
  juridique: [
    { numero:11,intitule:"Tâche qui t’épanouit…",            choix:[{lettre:'A',libelle:'Rédiger / actes'}, {lettre:'B',libelle:'Recevoir / conseiller'}] },
    { numero:12,intitule:"Compétence clé…",                  choix:[{lettre:'A',libelle:'Procédures / délais / terminologie'}, {lettre:'B',libelle:'Pédagogie / confiance'}] },
    { numero:13,intitule:"Journée idéale…",                  choix:[{lettre:'A',libelle:'Rédaction / recherches'}, {lettre:'B',libelle:'Rendez-vous clients'}] },
    { numero:14,intitule:"Reconnaissance voulue…",           choix:[{lettre:'A',libelle:'Référence dossiers complexes'}, {lettre:'B',libelle:'Clients qui recommandent'}] },
    { numero:15,intitule:"Dans 3 ans…",                      choix:[{lettre:'A',libelle:'Assistant·e juridique expert·e'}, {lettre:'B',libelle:'Collaborateur·trice juriste'}] }
  ],
  service: [
    { numero:11,intitule:"Environnement préféré…",           choix:[{lettre:'A',libelle:'Collectif (crèche/école/centre)'}, {lettre:'B',libelle:'Domicile (intime)'}] },
    { numero:12,intitule:"Tranche d’âge…",                   choix:[{lettre:'A',libelle:'0–6 ans'}, {lettre:'B',libelle:'3–12 ans'}] },
    { numero:13,intitule:"Ce qui t’énergise…",               choix:[{lettre:'A',libelle:'Lien affectif / routines'}, {lettre:'B',libelle:'Activités / groupe'}] },
    { numero:14,intitule:"Relation avec les familles…",      choix:[{lettre:'A',libelle:'Lien fort & continu'}, {lettre:'B',libelle:'Contact régulier / cadre'}] },
    { numero:15,intitule:"Fierté pro…",                      choix:[{lettre:'A',libelle:'Famille fidèle depuis la naissance'}, {lettre:'B',libelle:'Enfants qui réclament tes activités'}] }
  ]
};