// Notes de lecture du lab. Pour ajouter une étude : copier un bloc, changer son contenu.
// La page /etudes/<slug> et la carte de la page Solutions se créent toutes seules.
// Chaque chiffre doit venir de l'article cité. Mots simples, pas de deux-points dans les paragraphes.

export type Study = {
  slug: string;
  category: string;
  image: string;
  title: string; // titre de la note, en français
  summary: string; // résumé affiché sur la carte
  date: string; // date de la note
  source: {
    title: string;
    authors: string;
    journal: string;
    year: number;
    doi: string;
    licence: string;
    readAt: string; // version effectivement lue
  };
  sections: { title: string; paragraphs: string[]; table?: { caption: string; head: string[]; rows: string[][] } }[];
};

export const RAPPORTEUR = "Awouto Koffi Samson";

export const STUDIES: Study[] = [
  {
    slug: "prevoir-les-crises-alimentaires-par-la-presse",
    category: "Sécurité alimentaire",
    image: "/images/insight_food_security.webp",
    title: "Prévoir les crises alimentaires en lisant la presse",
    summary: "Des ordinateurs ont lu 11 millions d'articles de presse pour savoir où la faim allait frapper. Ils ont vu venir plus de crises que les indicateurs habituels.",
    date: "Décembre 2026",
    source: {
      title: "Predicting food crises using news streams",
      authors: "Ananth Balashankar, Lakshminarayanan Subramanian, Samuel P. Fraiberger",
      journal: "Science Advances, vol. 9, n° 9, article eabm3449",
      year: 2023,
      doi: "10.1126/sciadv.abm3449",
      licence: "CC BY 4.0",
      readAt: "Texte intégral déposé sur Europe PMC (PMC9984173)",
    },
    sections: [
      {
        title: "La question",
        paragraphs: [
          "Quand une crise alimentaire approche, l'aide doit partir tôt. Les signaux habituels, comme la pluie, les prix ou les conflits, arrivent souvent tard ou sont incomplets.",
          "Les chercheurs se sont posé une question simple. Les journaux parlent-ils des problèmes avant que les chiffres officiels ne bougent ?",
          "Le sujet est lourd. Selon la FAO, citée par les auteurs, le nombre de personnes sous-alimentées est passé de 624 millions en 2014 à 688 millions en 2019.",
          "Entre le moment où une région commence à souffrir et celui où l'alerte officielle tombe, plusieurs mois peuvent passer. Pendant ce temps, les familles réduisent les repas et vendent leurs bêtes ou leurs outils. Un journaliste, lui, peut raconter une invasion de ravageurs ou des combats le jour même.",
        ],
      },
      {
        title: "Ce qu'ils ont fait",
        paragraphs: [
          "Ils ont rassemblé 11,2 millions d'articles de presse en anglais, publiés par 5 421 sources.",
          "Un programme informatique a parcouru ces textes pour repérer les mots qui annoncent des difficultés, comme la sécheresse, les inondations, la hausse des prix, les ravageurs ou les combats. Il a compté, mois après mois et district par district, à quelle fréquence ces sujets revenaient.",
          "L'ordinateur a ensuite appris à partir du passé. On lui a montré ce que disait la presse, puis ce qui s'était réellement produit. Enfin, on lui a demandé de prévoir des périodes qu'il n'avait jamais vues, pour vérifier s'il devinait juste.",
          "Pour trouver les bons mots, ils sont partis de 13 expressions de départ et se sont aussi appuyés sur 93 études universitaires. Ils ont obtenu près de 2 000 pistes, puis n'ont gardé que les 167 qui annonçaient vraiment quelque chose. Elles ont été rangées en 12 grands thèmes.",
          "Pour savoir si une région allait mal, ils ont utilisé les notes d'un réseau d'alerte reconnu, FEWS NET, qui classe chaque district sur une échelle de 1 à 5. On parle de crise à partir du niveau 3 quand il dure.",
          "Ils ont alors comparé trois ordinateurs. Le premier ne regardait que les indicateurs habituels, le deuxième seulement la presse, le troisième les deux à la fois.",
          "En plus de la presse, les indicateurs habituels comprenaient le nombre de morts liés aux conflits, les prix des aliments, la pluie, l'évaporation et l'état de la végétation, ainsi que des données sur chaque district comme sa population, sa taille, son relief et la place de l'agriculture.",
        ],
      },
      {
        title: "Ce qu'ils ont trouvé",
        paragraphs: [
          "La presse apporte une vraie information en plus. L'étude porte sur 21 pays touchés par la faim, entre 2009 et 2020. Elle a compté 1 852 déclenchements de crise.",
          "Les alertes sont réglées pour être justes environ huit fois sur dix. À ce réglage, les indicateurs habituels annoncent 1 145 crises. En y ajoutant la presse, on en annonce 1 677. La presse aide même à prévoir jusqu'à un an à l'avance.",
          "Un exemple vient du Soudan du Sud en 2016. Les journaux ont beaucoup parlé de la chenille légionnaire, un ravageur, cinq mois avant que la situation alimentaire du district ne se dégrade officiellement.",
          "La différence est aussi nette pour les crises les plus graves. Sur 48, les indicateurs habituels en annoncent 26, et l'ensemble avec la presse en annonce 43.",
          "Les chercheurs ont aussi vérifié que les journaux ne racontent pas n'importe quoi. Quand la presse parle de conflit, de prix ou de sécheresse, cela suit de près les mesures officielles correspondantes.",
          "La presse seule fait déjà mieux que les indicateurs habituels, avec 1 432 crises annoncées contre 1 145. Les deux réunis donnent le meilleur résultat. Les auteurs ont aussi comparé avec les prévisions des experts, qui voient venir à peu près une crise sur deux. Ajouter l'avis des experts à l'ordinateur n'améliore pas nettement ses réponses.",
          "D'autres cas vont dans le même sens. En Somalie, dans le district de Jamaame en 2011, la presse s'est agitée environ cinq mois avant le changement officiel de niveau, alors que les chiffres sur les conflits ne signalaient encore aucun mort. En Éthiopie, dans le district de Majang, le manque de pluie de 2009 a précédé le passage au niveau de crise en juillet 2010.",
        ],
      },
      {
        title: "Les limites",
        paragraphs: [
          "Seuls les articles en anglais ont été lus. La méthode marche mieux là où les journaux parlent beaucoup du pays. Une région dont personne ne parle, ou où la presse est censurée, reste moins bien surveillée.",
          "Le résultat dépend en partie de quelques gros médias. Un seul groupe de presse africain fournit environ 18 articles sur 100. Si on le retire, les prévisions se trompent davantage.",
          "En retirant les dix plus grandes sources, qui représentent 38 articles sur 100, les erreurs augmentent d'environ 39 %. Une alerte bâtie sur la presse dépend donc de la santé et de la liberté des médias. Elle risque aussi de mieux voir les villes et les zones déjà connues que les villages isolés.",
        ],
      },
      {
        title: "Ce que le rapporteur en retient",
        paragraphs: [
          "Cette étude ne lit que l'anglais. Pour l'Afrique francophone, il faudrait essayer la même idée avec la presse en français et les radios en langues locales avant de s'y fier.",
          "L'intérêt est le temps gagné. Une alerte reçue des mois plus tôt permet de préparer des stocks, des semences ou des transferts d'argent avant que les familles ne vendent leurs biens pour manger. La presse ne remplace pas les agents de terrain, elle indique où les envoyer en priorité.",
          "Les auteurs pensent que la même démarche pourrait servir à surveiller des maladies ou les effets du climat. Pour un pays du Sahel, un premier essai raisonnable serait de suivre quelques régions pendant une saison, puis de comparer les alertes avec ce que les agents ont réellement observé.",
        ],
      },
    ],
  },
  {
    slug: "cibler-l-aide-avec-les-donnees-telephoniques-au-togo",
    category: "Ciblage de la pauvreté",
    image: "/images/insight_poverty_targeting.webp",
    title: "Au Togo, le téléphone pour trouver qui aider",
    summary: "Pendant la Covid-19, le Togo a utilisé la façon dont les gens se servent de leur téléphone pour repérer les plus pauvres et leur envoyer de l'argent.",
    date: "Décembre 2026",
    source: {
      title: "Machine learning and phone data can improve targeting of humanitarian aid",
      authors: "Emily Aiken, Suzanne Bellue, Dean Karlan, Christopher Udry, Joshua E. Blumenstock",
      journal: "Nature, vol. 603, p. 864 à 870",
      year: 2022,
      doi: "10.1038/s41586-022-04484-9",
      licence: "CC BY 4.0",
      readAt: "Version publiée, export texte de PubMed Central (PMC8967719)",
    },
    sections: [
      {
        title: "La question",
        paragraphs: [
          "En 2020, les restrictions liées à la Covid-19 ont privé beaucoup de Togolais de revenus. Le gouvernement voulait envoyer vite de l'argent aux plus pauvres, mais il n'avait pas de liste à jour disant qui ils étaient.",
          "Aller frapper à toutes les portes était trop long et risqué. Les chercheurs ont cherché si le téléphone portable pouvait aider.",
          "Le Togo compte environ 8 millions d'habitants, et plus de la moitié vivent sous le seuil international de pauvreté. Le programme d'aide s'appelait Novissi, ce qui veut dire solidarité en éwé. Il a été lancé le 8 avril 2020.",
          "Une première phase, à Lomé et ses environs, a payé environ 510 000 personnes. L'inscription se faisait avec un téléphone simple, sans internet. L'étude porte surtout sur la suite, dans les campagnes.",
          "Le gouvernement avait bien un fichier électoral mis à jour fin 2019, utilisé pour la première phase, mais un fichier d'électeurs ne dit pas qui a faim. Les femmes recevaient 12 250 francs CFA par mois et les hommes 10 500.",
        ],
      },
      {
        title: "Ce qu'ils ont fait",
        paragraphs: [
          "D'abord, ils ont repris des enquêtes où des familles avaient répondu à des questions sur leurs dépenses. On savait donc lesquelles étaient pauvres.",
          "Ensuite, pour les personnes qui avaient donné leur numéro, ils ont regardé comment elles utilisaient leur téléphone, par exemple les appels, les messages et les lieux d'où elles appelaient. Un programme a appris à reconnaître les habitudes qui vont souvent avec la pauvreté.",
          "Enfin, ce programme a estimé le niveau de vie d'autres abonnés. Ceux qu'il classait parmi les plus pauvres des zones rurales visées pouvaient recevoir l'aide par argent mobile. Cette phase disposait de 4 millions de dollars.",
          "Dans les campagnes, le choix s'est fait en deux temps. Des images satellite ont d'abord aidé à repérer les 100 cantons les plus pauvres sur 397. Le téléphone a ensuite servi à choisir les personnes à l'intérieur de ces cantons.",
          "Pour apprendre et pour vérifier, les chercheurs avaient une enquête de 2018 et 2019 auprès de 6 171 familles, puis une enquête par téléphone en septembre 2020 auprès de 8 915 habitants des campagnes. En tout, 154 238 personnes se sont inscrites pour la phase rurale.",
          "L'argent arrivait directement sur le téléphone, par argent mobile. Un essai avait été mené pendant l'été 2020 dans un canton, auprès d'environ 5 800 personnes, avant d'élargir. L'enquête par téléphone de septembre durait une quarantaine de minutes, et 35 personnes appelées sur 100 y ont répondu.",
        ],
      },
      {
        title: "Ce qu'ils ont trouvé",
        paragraphs: [
          "En zone rurale, le téléphone repère mieux les plus pauvres que le choix par zone géographique, qui consiste à aider tout un canton ou toute une préfecture.",
          "Il reste imparfait. Sur 100 personnes parmi les plus pauvres, il en trouve environ 47. Une enquête détaillée dans chaque foyer ferait mieux, mais elle demande beaucoup plus de temps et d'argent.",
          "Par rapport au choix par zone que le gouvernement envisageait, la méthode réduit de 4 à 21 % le nombre de pauvres oubliés. Par rapport à un registre complet de toutes les familles, que le Togo n'avait pas, elle en oublie de 9 à 35 % de plus.",
          "Les chercheurs ont aussi regardé si la méthode était injuste envers certains groupes. Ils n'ont pas trouvé d'oublis nettement plus fréquents pour les femmes, certaines ethnies, certaines religions ou certains âges.",
          "Pour 100 personnes très pauvres des campagnes, un choix au hasard en trouve 30, un choix par canton 33, un choix par préfecture 39 et le téléphone 47. Regarder seulement combien les gens dépensent pour leur téléphone n'en trouve que 32. C'est donc l'ensemble des habitudes qui renseigne, et pas seulement la dépense.",
          "Dans un exercice portant sur tout le pays, le téléphone en trouve 50 sur 100, quand un questionnaire détaillé et bien réglé en trouve 63. Les chercheurs ont aussi calculé le bien-être apporté par l'argent distribué. Dans les campagnes, le choix par téléphone est celui qui en apporte le plus.",
        ],
      },
      {
        title: "Les limites",
        paragraphs: [
          "Il faut avoir un téléphone pour être repéré. Lors de l'enquête de 2018 et 2019, en zone rurale, seules 33 femmes sur 100 en avaient un, contre 71 hommes sur 100.",
          "L'usage des données téléphoniques pose aussi des questions de vie privée. Enfin, la méthode perd en précision quand les données vieillissent.",
          "Beaucoup de gens sont écartés avant même le calcul. Il faut avoir entendu parler du programme, posséder une carte SIM et réussir à s'inscrire. Sur 245 454 personnes qui ont essayé, 176 517 y sont parvenues.",
          "Quand les données ont environ un an et demi, la méthode se trompe plus souvent sur les personnes qu'elle choisit. Les données des opérateurs sont confidentielles et ne peuvent pas être partagées, même si le programme de calcul est public. Les auteurs écrivent eux-mêmes que l'outil complète les autres méthodes sans les remplacer.",
        ],
      },
      {
        title: "Ce que le rapporteur en retient",
        paragraphs: [
          "Le téléphone est un secours rapide quand les données manquent. Il ne remplace pas les enquêtes de terrain, et il faut prévoir une autre porte d'entrée pour les personnes sans téléphone, surtout les femmes rurales.",
          "Pour un ministère ou une ONG, la leçon est pratique. En temps de crise, le téléphone permet d'agir en quelques semaines. En temps normal, mieux vaut construire un registre des familles et le tenir à jour.",
          "Avant de reprendre cette méthode ailleurs, il faudrait un accord clair avec les opérateurs, des règles de protection des données, une information dans les langues locales et un guichet où une personne oubliée peut se signaler.",
        ],
      },
    ],
  },
  {
    slug: "reconnaitre-les-maladies-du-manioc-en-photo",
    category: "Maladies des cultures",
    image: "/images/insight_crop_disease.webp",
    title: "Reconnaître les maladies du manioc en photo",
    summary: "En Tanzanie, des chercheurs ont appris à un ordinateur à reconnaître les maladies du manioc à partir de photos de feuilles.",
    date: "Décembre 2026",
    source: {
      title: "Deep Learning for Image-Based Cassava Disease Detection",
      authors: "Amanda Ramcharan, Kelsee Baranowski, Peter McCloskey, Babuali Ahmed, James Legg, David P. Hughes",
      journal: "Frontiers in Plant Science, vol. 8, article 1852",
      year: 2017,
      doi: "10.3389/fpls.2017.01852",
      licence: "CC BY",
      readAt: "Page de l'éditeur (résumé, introduction, méthodes et début des résultats)",
    },
    sections: [
      {
        title: "La question",
        paragraphs: [
          "Le manioc nourrit des millions de familles. Deux maladies, la mosaïque et la striure brune, font perdre plus d'un milliard de dollars par an en Afrique subsaharienne.",
          "Pour les reconnaître, il faut souvent un spécialiste, et il n'y en a pas dans chaque village. Une photo pourrait-elle suffire ?",
          "En Afrique, plus de 145 millions de tonnes de manioc ont été récoltées en 2014, sur 17 millions d'hectares. C'est une culture qui résiste bien et sur laquelle beaucoup de familles comptent.",
          "Une maladie repérée tard se répand par les boutures replantées la saison suivante. Le producteur ne s'en rend souvent compte qu'au moment de récolter des racines abîmées. Une réponse rapide, au champ, changerait la suite.",
        ],
      },
      {
        title: "Ce qu'ils ont fait",
        paragraphs: [
          "Ils ont photographié des feuilles de manioc pendant quatre semaines dans des champs d'essai près de Bagamoyo. Des spécialistes ont indiqué pour chaque image si la feuille était saine ou de quoi elle souffrait.",
          "Les photos ont été découpées pour obtenir 15 000 images de petites parties de feuilles, réparties également entre six cas.",
          "Un programme qui savait déjà reconnaître des objets ordinaires a ensuite été entraîné sur ces images. Pour finir, on lui a présenté des photos qu'il n'avait jamais vues et on a compté ses bonnes réponses.",
          "Au total, 11 670 photos ont été prises. Les six cas étudiés sont la feuille saine, la mosaïque, la striure brune, la maladie des taches brunes et les dégâts de deux petits ravageurs, l'acarien vert et l'acarien rouge.",
          "Au lieu de tout apprendre depuis zéro, le programme réutilise ce qu'il sait déjà des formes et des couleurs. Seule la dernière étape est réapprise avec les feuilles de manioc. Cela demande beaucoup moins d'images et un matériel plus modeste.",
          "Les photos ont été prises avec un appareil Sony de 20 millions de pixels dans les champs d'essai de l'IITA, un institut international d'agriculture tropicale. Un premier ensemble réunissait 2 756 feuilles entières, soit quelques centaines par cas, en écartant les feuilles touchées par plusieurs problèmes à la fois.",
        ],
      },
      {
        title: "Ce qu'ils ont trouvé",
        paragraphs: [
          "Dans le meilleur cas, le programme donne la bonne réponse 93 fois sur 100. Les maladies sont très bien reconnues.",
          "Les feuilles saines sont plus difficiles à identifier que les feuilles malades.",
          "Le résultat dépend du nombre d'images utilisées pour apprendre. Avec les petites parties de feuilles, il va de 80 bonnes réponses sur 100 quand le programme apprend peu, à 93 quand il apprend sur la plus grande part des images.",
          "Avec des feuilles entières, il va de 73 à 91. Les chercheurs ont aussi essayé trois façons de trancher, et deux d'entre elles donnent des résultats proches.",
          "Dans le meilleur cas, sur 100 photos, la bonne réponse est donnée 98 fois pour la maladie des taches brunes et pour la striure brune, 96 fois pour la mosaïque et l'acarien rouge, et 95 fois pour l'acarien vert. Les feuilles saines sont reconnues 78 fois sur 100 quand elles sont entières et 83 fois quand elles sont découpées.",
        ],
      },
      {
        title: "Les limites",
        paragraphs: [
          "Toutes les photos viennent du même endroit et de la même période, avec un bon appareil photo. Rien ne garantit le même résultat avec le téléphone d'un producteur, dans une autre région. Cette remarque est celle du rapporteur.",
          "Les feuilles qui cumulaient plusieurs maladies ont été écartées, alors qu'elles existent dans les champs. Les images de départ ont été choisies avec soin. Une feuille mal éclairée, couverte de poussière ou photographiée de loin pourrait donner une réponse moins fiable.",
        ],
      },
      {
        title: "Ce que le rapporteur en retient",
        paragraphs: [
          "Des photos bien identifiées par des spécialistes peuvent déjà donner un outil utile. L'étape suivante est de l'essayer au champ, avec des téléphones ordinaires et un agronome pour confirmer les cas douteux.",
          "On peut imaginer un agent agricole qui photographie une feuille, reçoit une première réponse, puis montre au producteur quoi faire, par exemple arracher les plants atteints et choisir des boutures saines. La réponse de la machine reste un premier avis.",
          "Une feuille saine prise pour une feuille malade peut pousser un producteur à arracher un bon plant. C'est une raison de plus pour garder l'agronome dans la boucle. Un essai utile consisterait à recueillir des photos prises par les producteurs eux-mêmes, dans leur langue et avec leurs téléphones.",
        ],
      },
    ],
  },
];
