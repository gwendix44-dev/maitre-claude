/* Mise à jour 2 : nouveaux cours, questions supplémentaires, projets, glossaire. Chargé après data.js. */
(function () {
  "use strict";
  const D = window.DATA;
  const q = (question, o, b, e) => ({ q: question, o, b, e });
  const mod = (id) => D.modules.find((m) => m.id === id);
  const addQ = (lid, list) => { D.modules.forEach((m) => m.lessons.forEach((l) => { if (l.id === lid) l.quiz.push(...list); })); };

  /* ---------- Questions supplémentaires (4 par leçon au total) ---------- */
  addQ("1.1", [
    q("Pour économiser des tokens, le plus efficace est de…", ["Écrire en majuscules", "Démarrer une conversation neuve quand le sujet change", "Éviter les accents", "Poser des questions très longues"], 1, "Une conversation courte et ciblée évite de relire un gros historique à chaque message."),
    q("En français, un mot coûte en général…", ["Exactement 1 token", "Souvent un peu plus de tokens qu'en anglais", "Toujours moins qu'en anglais", "Aucun token"], 1, "Les mots plus longs et accentués se découpent en plus de morceaux.")
  ]);
  addQ("1.2", [
    q("Claude se souvient-il par défaut d'une conversation précédente ?", ["Oui, de toutes", "Non, sauf si une fonction de mémoire est activée", "Seulement des fichiers", "Seulement la nuit"], 1, "Sans mémoire activée, chaque conversation repart de zéro."),
    q("Comment garder une info importante en vue ?", ["Espérer qu'il s'en souvienne", "La rappeler ou la recoller dans la conversation", "L'écrire en tout petit", "Changer d'appareil"], 1, "Ce qui n'est pas dans la fenêtre de contexte n'est pas pris en compte.")
  ]);
  addQ("1.3", [
    q("Quelle demande réduit le risque d'invention ?", ["« Réponds vite »", "« Dis-moi si tu n'es pas sûr et cite tes sources »", "« Sois très confiant »", "« Invente si besoin »"], 1, "Demander de signaler l'incertitude et les sources limite les réponses inventées."),
    q("Où le risque d'hallucination est-il le plus élevé ?", ["Reformuler un texte que tu fournis", "Une statistique précise ou une citation exacte", "Un simple bonjour", "Une liste de courses"], 1, "Plus on demande un détail précis et vérifiable, plus il faut contrôler.")
  ]);
  addQ("2.1", [
    q("Dans les cinq ingrédients, « Données » désigne…", ["Ton âge", "La matière que tu fournis à Claude", "Le nombre de tokens", "L'heure de la demande"], 1, "Ce sont les textes, chiffres ou fichiers sur lesquels Claude doit travailler."),
    q("Quelle demande est la plus précise ?", ["Écris un texte sur les trains", "Écris 150 mots sur les trains de nuit pour des 18-30 ans, ton direct, sans emoji", "Texte train svp", "Fais un truc"], 1, "Elle donne longueur, sujet, public, ton et un interdit.")
  ]);
  addQ("2.2", [
    q("Pourquoi dire ce que tu ne veux pas ?", ["Pour compliquer la demande", "Pour éviter les réflexes génériques", "Pour allonger le texte", "Ça ne sert à rien"], 1, "Un interdit clair coupe les automatismes (formules creuses, style banal)."),
    q("Combien d'exemples suffisent souvent à fixer un style ?", ["Un ou deux bons exemples", "Cent", "Aucun", "Dix pages"], 0, "Un ou deux exemples bien choisis donnent déjà une direction nette.")
  ]);
  addQ("2.3", [
    q("Itérer, c'est…", ["Tout recommencer à chaque fois", "Corriger par petites étapes ciblées", "Changer de modèle", "Effacer la conversation"], 1, "On garde ce qui marche et on corrige un point à la fois."),
    q("Quelle consigne protège le mieux contre une appli générique ?", ["« Fais joli »", "« Pose-moi tes questions, propose un plan, montre un seul écran »", "« Fais vite »", "« Fais comme les autres »"], 1, "Tu cadres la direction avant que tout soit construit.")
  ]);
  addQ("3.1", [
    q("Que fait Claude Code avant une action sensible ?", ["Rien", "Il demande ton autorisation", "Il appelle un ami", "Il éteint l'ordinateur"], 1, "Tu valides, donc tu dois comprendre ce qu'il propose."),
    q("Où trouver la méthode d'installation à jour ?", ["Dans une vieille vidéo", "Sur la documentation officielle", "Dans un forum au hasard", "Nulle part"], 1, "Les méthodes changent : la page officielle est la référence.")
  ]);
  addQ("3.2", [
    q("Quelle commande peut générer un premier CLAUDE.md ?", ["/init", "/exit", "/money", "/off"], 0, "/init analyse le projet et propose un brouillon."),
    q("Que ne faut-il jamais mettre dans CLAUDE.md ?", ["Des règles de design", "Des mots de passe et clés secrètes", "Le but du projet", "Tes règles de travail"], 1, "Ce fichier peut finir dans un dépôt : aucun secret dedans.")
  ]);
  addQ("3.3", [
    q("/compact sert à…", ["Supprimer le projet", "Résumer la conversation pour libérer du contexte", "Compiler l'appli", "Changer de modèle"], 1, "Il condense l'historique pour garder de la place."),
    q("Quand faire un point de contrôle ?", ["Jamais", "Après chaque grosse étape", "Seulement à la toute fin", "Une fois par an"], 1, "Contrôler tôt évite de découvrir une dérive trop tard.")
  ]);

  /* ---------- Module 1 : deux cours en plus ---------- */
  mod("m1").lessons.push(
    { id: "1.4", titre: "Choisir le bon modèle", duree: 4,
      objectif: "Savoir quand prendre un modèle rapide et quand monter en puissance.",
      sections: [
        "<p>Claude existe en plusieurs <strong>modèles</strong>. Les plus légers répondent vite et consomment peu. Les plus puissants réfléchissent mieux sur les tâches difficiles, mais sont plus lents et usent plus vite ta limite d'usage.</p><p>Les noms et la gamme évoluent régulièrement : le sélecteur de modèle de l'appli donne la liste à jour.</p>",
        "<h2>Comment choisir</h2><ul><li>Tâche simple et répétitive (trier, reformuler, résumer court) : un modèle rapide suffit.</li><li>Tâche complexe (plan d'appli, analyse longue, code délicat) : un modèle plus puissant.</li><li>Commence petit. Si le résultat est faible, monte d'un cran.</li></ul><div class=\"callout\"><p>Le plus puissant n'est pas toujours le meilleur choix : c'est le plus adapté à la tâche.</p></div>"
      ],
      exercice: { consigne: "Choisis une vraie tâche et teste-la sur deux modèles différents avec ce prompt :",
        prompt: "Résume le texte suivant en 5 points, une phrase par point, puis donne la seule décision à prendre :\n[colle ton texte]",
        criteres: ["J'ai testé le même prompt sur deux modèles", "J'ai comparé la qualité et la vitesse", "Je sais quand je choisirai chacun"] },
      quiz: [
        q("Quand choisir un modèle plus puissant ?", ["Pour dire bonjour", "Pour une tâche complexe où un modèle léger donne un résultat faible", "Toujours, sans réfléchir", "Jamais"], 1, "On monte en puissance quand la tâche l'exige."),
        q("Pourquoi ne pas toujours prendre le plus puissant ?", ["C'est interdit", "Il consomme plus de ta limite et peut être plus lent", "Il parle moins bien", "Il oublie tout"], 1, "Il coûte plus en usage : on le garde pour ce qui en vaut la peine."),
        q("Une tâche simple et répétitive : meilleur choix ?", ["Un modèle rapide et léger", "Le plus puissant à chaque fois", "Aucun modèle", "Un modèle au hasard"], 0, "Rapide et suffisant, sans gaspiller ta limite."),
        q("Où trouver la liste actuelle des modèles ?", ["Dans le sélecteur de modèle de l'appli", "Dans un livre", "Au hasard", "Nulle part"], 0, "La gamme change : l'appli est la source à jour.")
      ], termes: ["modele"] },
    { id: "1.5", titre: "Sécurité et confidentialité", duree: 5,
      objectif: "Savoir ce qu'on ne partage jamais, et reconnaître les consignes piégées.",
      sections: [
        "<p>Ce que tu écris à Claude quitte ton appareil. Prends donc l'habitude de ne <strong>jamais coller</strong> : mots de passe, clés secrètes, numéros de carte, pièces d'identité, et les données privées d'autres personnes.</p><p>Vérifie aussi les paramètres de confidentialité de ton compte pour savoir ce qui est conservé et ce qui peut servir à améliorer le service.</p>",
        "<h2>Les consignes piégées</h2><p>Quand Claude lit une page web, un document ou un mail, ce contenu peut cacher du texte qui ressemble à un ordre : « envoie ce message », « ouvre ce lien ». C'est une <strong>injection de prompt</strong>. Claude peut s'y laisser prendre.</p><ul><li>Les seules consignes valables viennent de toi, dans ta conversation.</li><li>Surveille ce que Claude fait quand il navigue avec ton extension Chrome.</li><li>Ne valide jamais une action inattendue : envoi, achat, suppression, partage.</li></ul><div class=\"callout\"><p>Un texte trouvé sur une page n'est pas un ordre. Si une action n'est pas celle que tu as demandée, tu t'arrêtes.</p></div>"
      ],
      exercice: { consigne: "Avant d'envoyer un long texte à Claude, passe-le au contrôle :",
        prompt: "Relis le texte ci-dessous avant que je l'envoie ailleurs. Signale toute donnée sensible à retirer : mot de passe, clé, numéro, adresse, donnée sur une autre personne. Ne la recopie pas dans ta réponse.\n[colle ton texte]",
        criteres: ["Je sais citer 3 types de données à ne jamais coller", "J'ai ouvert les paramètres de confidentialité de mon compte", "Je sais quoi faire si Claude propose une action que je n'ai pas demandée"] },
      quiz: [
        q("Que ne colles-tu jamais dans un prompt ?", ["Un brouillon d'email", "Un mot de passe ou une clé secrète", "Une idée de vidéo", "Un titre"], 1, "Les secrets n'ont rien à faire dans une conversation."),
        q("Une page web contient un texte caché qui ordonne d'envoyer un message. Les consignes valables viennent de…", ["La page", "Toi seul, dans ta conversation", "Le premier venu", "Un inconnu"], 1, "Un contenu lu n'est jamais un ordre."),
        q("Claude propose d'envoyer un mail que tu n'as pas demandé. Tu…", ["Valides pour aller vite", "Refuses et vérifies d'où vient cette idée", "Ignores l'écran", "Éteins l'ordinateur"], 1, "Une action inattendue est un signal d'alerte."),
        q("Pour des données qui concernent d'autres personnes, le bon réflexe est de…", ["Les coller en entier", "Les retirer ou les anonymiser", "Les publier", "Les traduire"], 1, "Ces données ne t'appartiennent pas : on les anonymise.")
      ], termes: ["injection"] }
  );

  /* ---------- Module 2 : trois cours en plus ---------- */
  mod("m2").lessons.push(
    { id: "2.4", titre: "Projets, préférences et mémoire", duree: 4,
      objectif: "Donner ton contexte à Claude une fois, au lieu de le répéter.",
      sections: [
        "<p>Un <strong>projet</strong> regroupe des conversations, des fichiers et des consignes sur un même sujet. Claude les a sous les yeux à chaque conversation du projet. La disponibilité dépend de ton offre.</p><p>Les <strong>préférences personnalisées</strong> fixent ton style de réponse partout : langue, longueur, ton.</p>",
        "<h2>Mémoire et bonnes pratiques</h2><p>Selon tes paramètres, Claude peut retenir des informations d'une conversation à l'autre. Tu peux la consulter, la corriger ou la couper.</p><ul><li>Mets dans les instructions du projet ton brief permanent : contexte, règles de réponse, ce qu'il doit te demander si c'est ambigu.</li><li>Garde les préférences courtes et précises.</li><li>N'y mets aucune donnée sensible.</li></ul><div class=\"callout\"><p>C'est l'équivalent de CLAUDE.md, mais pour tes conversations de tous les jours.</p></div>"
      ],
      exercice: { consigne: "Prépare les instructions d'un projet, puis colle-les dans son réglage :",
        prompt: "Écris les instructions d'un projet [nom du projet]. Contenu : mon contexte en 3 lignes, mes règles de réponse (courtes, directes, sans formules de politesse), et ce que tu dois toujours me demander si c'est ambigu. 15 lignes maximum.",
        criteres: ["J'ai des instructions de projet de 15 lignes maximum", "Je les ai ajoutées à un vrai projet", "J'ai regardé ce que la mémoire retient et je peux la régler"] },
      quiz: [
        q("À quoi sert un projet ?", ["À regrouper conversations, fichiers et consignes sur un sujet", "À supprimer des conversations", "À changer de langue", "À payer son forfait"], 0, "Le contexte reste le même d'une conversation à l'autre."),
        q("Les préférences personnalisées servent à…", ["Fixer ton style de réponse partout", "Stocker tes mots de passe", "Choisir ton forfait", "Rien du tout"], 0, "Tu règles langue, ton et longueur une seule fois."),
        q("La mémoire de Claude…", ["Se consulte et se règle selon tes paramètres", "Est secrète et fixe", "N'existe pas", "Est publique"], 0, "Tu gardes la main sur ce qui est retenu."),
        q("Que mettre dans les instructions d'un projet ?", ["Ton contexte et tes règles de réponse", "Ton mot de passe", "Rien", "Des blagues"], 0, "Un brief permanent, sans donnée sensible.")
      ], termes: ["projet", "memoire"] },
    { id: "2.5", titre: "Recherche web, fichiers et artifacts", duree: 5,
      objectif: "Choisir la bonne fonction selon ce que tu veux obtenir.",
      sections: [
        "<p>Claude ne se limite pas à discuter. Quatre fonctions changent beaucoup de choses :</p><ul><li><strong>Recherche web</strong> : pour les infos récentes (prix, actualité, versions). Demande les sources.</li><li><strong>Recherche approfondie</strong> : pour une question large qui demande plusieurs sources et un rapport. Plus long, plus complet.</li><li><strong>Fichiers joints</strong> : PDF, images, tableurs. Claude lit le contenu.</li><li><strong>Artifacts</strong> : un espace à côté du chat où Claude crée un document, une page ou une petite appli que tu gardes et modifies.</li></ul>",
        "<h2>Choisir le bon outil</h2><ul><li>Fait récent : recherche web.</li><li>Sujet large à creuser : recherche approfondie.</li><li>Analyse d'un document à toi : fichier joint.</li><li>Livrable à garder ou partager : artifact.</li></ul><div class=\"callout\"><p>Demande toujours les sources, et dis-lui de t'avouer quand il ne trouve rien plutôt que d'inventer.</p></div>"
      ],
      exercice: { consigne: "Active la recherche web dans une conversation et envoie :",
        prompt: "Cherche sur le web [ton sujet] et donne-moi 5 points avec la source de chacun. Si tu ne trouves pas une information, dis-le au lieu de l'inventer.",
        criteres: ["La recherche web était activée", "Chaque point avait une source", "J'ai ouvert au moins une source pour vérifier"] },
      quiz: [
        q("Pour une info récente (prix, actualité), j'utilise…", ["La recherche web", "Rien, Claude sait tout", "Un fichier au hasard", "Un artifact"], 0, "Ses connaissances ont une date limite : la recherche comble l'écart."),
        q("La recherche approfondie convient à…", ["Une question simple", "Une question large qui demande plusieurs sources", "Dire bonjour", "Corriger une faute"], 1, "Elle croise plusieurs sources et produit un rapport."),
        q("Pour qu'il analyse un PDF, je…", ["Le joins à la conversation", "Le décris de mémoire", "Le tape en majuscules", "J'attends"], 0, "Il lit directement le contenu du fichier."),
        q("Un artifact, c'est…", ["Un espace à côté du chat où Claude crée un document ou une page à garder", "Un virus", "Un modèle", "Un forfait"], 0, "C'est le livrable, séparé de la discussion.")
      ], termes: ["artifact"] },
    { id: "2.6", titre: "Contenu IA : règles des plateformes", duree: 5,
      objectif: "Publier sans mauvaise surprise sur TikTok et YouTube.",
      sections: [
        "<p>Les plateformes ont des règles sur le contenu généré ou modifié par IA. En général, elles demandent d'indiquer les contenus <strong>réalistes</strong> créés ou altérés avec l'IA. Les règles changent : lis toujours la page officielle de la plateforme avant de publier.</p>",
        "<h2>Trois points à surveiller</h2><ul><li><strong>Mention IA</strong> : une voix, un visage ou une scène réaliste générés doivent souvent être signalés.</li><li><strong>Monétisation</strong> : un contenu répétitif, produit en masse sans valeur ajoutée, peut être limité ou non monétisé selon les règles en vigueur.</li><li><strong>Droits</strong> : une image ou une musique d'un tiers reste protégée, même retouchée par une IA.</li></ul><div class=\"callout\"><p>Ce qui te distingue : ton angle, ta voix, ton expérience. L'IA accélère, elle ne remplace pas ça.</p></div>"
      ],
      exercice: { consigne: "Prépare ta publication avec ce prompt, puis vérifie toi-même sur les pages officielles :",
        prompt: "Je publie sur [TikTok / YouTube] des vidéos [type de vidéos] avec ces outils d'IA : [outils]. Liste ce que les règles de la plateforme demandent sur le contenu généré par IA et la monétisation. Donne les liens officiels et dis-moi ce dont tu n'es pas sûr, car je vérifierai moi-même.",
        criteres: ["J'ai ouvert la page officielle de règles", "J'ai noté ce que je dois indiquer comme contenu IA", "J'ai vérifié les droits de mes images et musiques"] },
      quiz: [
        q("Avant de publier une vidéo réaliste faite avec l'IA, tu…", ["Ignores les règles", "Consultes les règles officielles sur la mention IA", "Supprimes ton compte", "Changes de nom"], 1, "Les règles changent : on vérifie à la source."),
        q("Un contenu répétitif produit en masse sans valeur ajoutée risque…", ["D'être limité ou non monétisé selon les règles", "D'être récompensé", "Rien du tout", "D'être interdit partout, toujours"], 0, "Les plateformes valorisent le contenu original."),
        q("Une image trouvée en ligne et retouchée par une IA est-elle libre de droits ?", ["Oui", "Non, les droits d'origine restent", "Seulement le lundi", "Toujours"], 1, "La retouche ne supprime pas les droits de l'auteur."),
        q("Comment rendre ta chaîne moins générique ?", ["Ajouter ton angle, ta voix et ton expérience", "Copier les autres", "Publier sans relire", "Tout automatiser sans contrôle"], 0, "C'est ce que l'IA ne peut pas fabriquer à ta place.")
      ], termes: ["prompt"] }
  );

  /* ---------- Module 3 : trois cours en plus ---------- */
  mod("m3").lessons.push(
    { id: "3.4", titre: "GitHub pour débutant", duree: 5,
      objectif: "Comprendre ce que fait l'extension Chrome quand elle met ton appli en ligne.",
      sections: [
        "<p><strong>Git</strong> garde l'historique des modifications d'un projet. <strong>GitHub</strong> est le site qui héberge ce projet. Le <strong>dépôt</strong> (repo) est le dossier du projet. Un <strong>commit</strong> est une sauvegarde nommée d'un état du projet. La branche <code>main</code> est la version principale.</p><p><strong>GitHub Pages</strong> transforme un dépôt en site accessible par un lien.</p>",
        "<h2>Ce que fait l'extension à ta place</h2><p>Elle crée un dépôt, dépose des fichiers, enregistre un commit, active Pages. Tu dois pouvoir vérifier chaque étape.</p><ul><li>Un dépôt <strong>public</strong> est visible par tout le monde : aucun secret dedans.</li><li>L'onglet des commits te permet de revenir à une version précédente.</li><li>Lis le message de chaque commit : il dit ce qui a changé.</li></ul><div class=\"callout\"><p>Mettre en ligne, c'est publier. Tu valides toujours le nom du dépôt et sa visibilité.</p></div>"
      ],
      exercice: { consigne: "Ouvre ton dépôt sur github.com, repère l'historique des commits et le lien de la page publiée, puis envoie :",
        prompt: "Explique-moi mon dépôt GitHub [nom du dépôt] : liste ses fichiers, dis à quoi sert chacun, et indique où je vois l'historique pour revenir en arrière.",
        criteres: ["J'ai trouvé l'historique des commits", "J'ai trouvé le lien de ma page publiée", "Je sais si mon dépôt est public ou privé"] },
      quiz: [
        q("Un commit, c'est…", ["Une sauvegarde nommée d'un état du projet", "Un virus", "Un compte", "Un langage"], 0, "Chaque commit fige une version que tu peux retrouver."),
        q("Un dépôt public sur GitHub…", ["Est visible par tout le monde : aucun secret dedans", "Est caché", "Coûte cher", "Est supprimé chaque nuit"], 0, "Public veut dire lisible par n'importe qui."),
        q("GitHub Pages sert à…", ["Mettre en ligne un site depuis un dépôt", "Écrire un livre", "Envoyer des mails", "Compter les tokens"], 0, "Ton dépôt devient un site avec son propre lien."),
        q("L'historique des commits permet de…", ["Revenir à une version précédente", "Changer de clavier", "Payer", "Rien"], 0, "C'est ton filet de sécurité.")
      ], termes: ["commit", "github", "depot", "ghpages"] },
    { id: "3.5", titre: "Corriger un bug sans paniquer", duree: 5,
      objectif: "Décrire un problème pour obtenir un vrai correctif.",
      sections: [
        "<p>« Ça marche pas » ne permet à personne d'aider, Claude compris. Pour un bon correctif, donne <strong>trois choses</strong> : ce que tu voulais, ce qui se passe, et le <strong>message d'erreur exact</strong>.</p><p>Dans Chrome, la <strong>console</strong> affiche les erreurs de la page : F12, ou Ctrl+Maj+J sur Windows, Cmd+Option+J sur Mac. Une capture d'écran aide aussi.</p>",
        "<h2>La méthode</h2><ul><li>Un bug à la fois.</li><li>Demande d'abord la <em>cause</em>, puis le plus petit correctif possible.</li><li>Refais le test après chaque correctif.</li><li>Après trois essais ratés, repars d'une conversation neuve avec un résumé propre du problème.</li></ul><div class=\"callout\"><p>Plus tu précises le problème, moins Claude devine, et moins il casse autre chose.</p></div>"
      ],
      exercice: { consigne: "Au prochain bug, remplis ce modèle :",
        prompt: "Ce que je voulais : [ton objectif].\nCe qui se passe : [le comportement].\nMessage d'erreur exact : [copié depuis la console].\nExplique d'abord la cause en 3 lignes, puis propose le plus petit correctif possible. Ne change rien d'autre.",
        criteres: ["J'ai ouvert la console du navigateur", "J'ai copié le message d'erreur exact", "J'ai refait le test après le correctif"] },
      quiz: [
        q("Pour demander un correctif, il faut donner…", ["Ce que tu voulais, ce qui se passe et le message d'erreur exact", "« Ça marche pas »", "Rien", "Une capture floue"], 0, "Ces trois éléments suffisent à cibler la cause."),
        q("La console du navigateur sert à…", ["Voir les messages d'erreur de la page", "Changer de thème", "Payer", "Écrire des posts"], 0, "C'est là que s'affichent les erreurs."),
        q("Après un correctif, tu…", ["Refais le test pour vérifier", "Fais confiance", "Supprimes tout", "Changes de projet"], 0, "Un correctif non testé n'est pas un correctif."),
        q("Trois correctifs ont échoué. Que faire ?", ["Insister indéfiniment", "Repartir dans une nouvelle conversation avec un résumé clair", "Abandonner", "Tout effacer"], 1, "Un historique confus empire les choses : on repart propre.")
      ], termes: ["console"] },
    { id: "3.6", titre: "Tester une appli générée", duree: 5,
      objectif: "Vérifier une appli avant de la croire et de la publier.",
      sections: [
        "<p>Une appli générée peut <strong>avoir l'air parfaite</strong> et ne pas marcher. Teste toujours le parcours principal, de bout en bout, comme un vrai utilisateur.</p>",
        "<h2>Que tester</h2><ul><li>Le parcours principal : l'action pour laquelle l'appli existe.</li><li>Les <strong>cas limites</strong> : champ vide, texte très long, petit écran, pas de connexion.</li><li>Le rechargement : les données sont-elles toujours là ?</li></ul><h2>Avant de publier</h2><p>Vérifie qu'aucune donnée personnelle ni aucun secret ne se trouve dans les fichiers. Passe la checklist qualité de l'appli.</p><div class=\"callout\"><p>Demande à Claude de jouer le testeur : il liste des scénarios que tu n'aurais pas pensé à essayer.</p></div>"
      ],
      exercice: { consigne: "Pour une de tes applis, envoie :",
        prompt: "Agis comme un testeur méticuleux. Pour mon appli [description], liste 10 scénarios de test, du plus important au moins important. Pour chacun : ce que je fais, ce que je dois voir.",
        criteres: ["J'ai exécuté au moins 5 scénarios", "J'ai passé la checklist qualité", "J'ai noté un défaut dans mon carnet de bord"] },
      quiz: [
        q("Pourquoi tester une appli générée ?", ["Elle peut sembler correcte et ne pas marcher", "Elle est toujours parfaite", "C'est interdit", "Pour perdre du temps"], 0, "L'apparence ne garantit pas le fonctionnement."),
        q("Un cas limite, c'est…", ["Un champ vide, un texte très long ou un petit écran", "Un cas parfait", "Un modèle", "Un abonnement"], 0, "Les cas limites révèlent les bugs cachés."),
        q("Avant de publier, tu vérifies surtout que…", ["Aucune donnée personnelle ni secret n'est dans les fichiers", "La couleur est bleue", "Le fichier est lourd", "Tu as dormi"], 0, "Ce qui est publié peut être lu par n'importe qui."),
        q("Comment utiliser Claude pour tester ?", ["Lui demander de jouer un testeur et de lister des scénarios", "Lui demander de deviner", "Ne pas l'utiliser", "Lui demander d'effacer l'appli"], 0, "Il propose des scénarios que tu n'aurais pas imaginés.")
      ], termes: ["cas"] }
  );

  /* ---------- Objectifs, glossaire, défis, galerie ---------- */
  const bientot = D.objectifs.pop();
  D.objectifs.push(
    { id: "g6", titre: "Utiliser Claude sans se faire piéger", detail: "Données à protéger, consignes cachées.", ligne: "l1", lecon: "1.5" },
    { id: "g7", titre: "Comprendre GitHub", detail: "Dépôt, commit, mise en ligne.", ligne: "l3", lecon: "3.4" },
    { id: "g8", titre: "Corriger un bug sans paniquer", detail: "Un message d'erreur, un correctif.", ligne: "l3", lecon: "3.5" },
    bientot
  );
  Object.assign(D.glossaire, {
    modele: ["Modèle", "Version de Claude, plus rapide et légère ou plus puissante. Tu choisis selon la tâche."],
    projet: ["Projet", "Espace qui regroupe conversations, fichiers et consignes sur un sujet. Les instructions restent en vue."],
    memoire: ["Mémoire", "Informations que Claude peut retenir d'une conversation à l'autre, selon tes paramètres. Tu peux les consulter et les régler."],
    artifact: ["Artifact", "Espace à côté du chat où Claude crée un document, une page ou une petite appli que tu gardes."],
    injection: ["Injection de prompt", "Texte caché dans une page, un mail ou un document qui imite une consigne pour piéger Claude. Seules tes consignes comptent."],
    commit: ["Commit", "Sauvegarde nommée d'un état du projet dans Git. Il permet de revenir en arrière."],
    github: ["GitHub", "Site qui héberge tes dépôts et leur historique, et qui peut les mettre en ligne via Pages."],
    console: ["Console du navigateur", "Panneau de Chrome (F12) qui affiche les erreurs de la page. Utile pour décrire un bug."],
    cas: ["Cas limite", "Situation inhabituelle (champ vide, texte très long, petit écran) qui révèle les bugs cachés."]
  });
  D.defis.push(
    "Relis un texte que tu allais envoyer à Claude et retire toute donnée sensible, puis note tes 3 règles de sécurité.",
    "Ouvre ton dépôt GitHub, trouve l'historique des commits et le lien de ta page publiée.",
    "Prends un vrai bug, décris-le avec les trois éléments (voulu, constaté, erreur exacte) et fais corriger.",
    "Lis la page officielle de règles d'une plateforme sur le contenu IA et note ce que tu dois indiquer."
  );
  D.galerie.push(
    { titre: "Un bug", avant: "Mon appli marche pas.", apres: "Je voulais que le bouton Enregistrer ajoute un prompt. Quand je clique, rien ne se passe. Erreur dans la console : [message exact]. Explique la cause en 3 lignes, puis propose le plus petit correctif. Ne change rien d'autre.", effet: "Trois informations précises, donc un correctif ciblé." },
    { titre: "Une recherche web", avant: "Dis-moi les nouveautés de cette appli.", apres: "Cherche sur le web les nouveautés récentes de [appli] et donne 5 points avec la source de chacun. Si tu ne trouves pas une information, dis-le au lieu de l'inventer.", effet: "Des sources et la permission d'avouer qu'il ne sait pas." }
  );
  D.checklist.push("Aucun mot de passe ni clé secrète dans les fichiers du projet", "Le dépôt GitHub est public seulement si je le veux vraiment");

  /* ---------- Mini-projets ---------- */
  D.projets = [
    { id: "p1", ligne: "l3", titre: "Une appli perso qui n'a pas l'air cheap", resume: "De l'idée à la mise en ligne, en gardant la main à chaque étape.",
      etapes: [
        { t: "Décris ton idée en 3 phrases dans ton carnet de bord." },
        { t: "Fais-toi poser les questions avant de coder.", p: "Avant de coder quoi que ce soit, pose-moi toutes les questions nécessaires jusqu'à être sûr à 95 % de comprendre. Ensuite propose un plan en 5 étapes et attends mon accord.\nAppli : [ton idée]" },
        { t: "Fais écrire un CLAUDE.md de 20 lignes maximum.", p: "Écris un CLAUDE.md de 20 lignes maximum pour mon projet [description] : but, règles de design, règles de travail, et ce qu'il ne faut jamais faire. Aucun secret dedans." },
        { t: "Valide le plan, puis demande un seul écran." },
        { t: "Teste cet écran sur petit mobile et sur ordinateur." },
        { t: "Passe la checklist qualité (menu Plus)." },
        { t: "Mets l'appli en ligne avec GitHub Pages, après avoir vérifié qu'aucun secret n'est dans les fichiers." },
        { t: "Note dans ton carnet ce qui a marché et ce qui a échoué." }
      ] },
    { id: "p2", ligne: "l2", titre: "Mon kit de prompts", resume: "Cinq prompts solides, notés, prêts à resservir.",
      etapes: [
        { t: "Écris et enregistre un prompt de brief d'appli dans Mes prompts." },
        { t: "Écris et enregistre un prompt de script de vidéo." },
        { t: "Écris et enregistre un prompt de titres avec un exemple et une contrainte chiffrée." },
        { t: "Écris et enregistre un prompt de résumé avec format et limite." },
        { t: "Écris et enregistre un prompt de vérification de faits." },
        { t: "Note chaque prompt de 1 à 5 étoiles après l'avoir utilisé." }
      ] },
    { id: "p3", ligne: "l1", titre: "Mon audit de sécurité", resume: "Faire le tour de ce que tu partages, et poser tes règles.",
      etapes: [
        { t: "Liste ce que tu as déjà collé dans Claude qui n'aurait pas dû l'être." },
        { t: "Ouvre les paramètres de confidentialité de ton compte et lis-les." },
        { t: "Regarde ce que la mémoire retient et corrige ce qui doit l'être." },
        { t: "Vérifie tes dépôts GitHub publics : aucun secret dedans." },
        { t: "Décide trois règles personnelles et note-les dans ton carnet.", p: "Aide-moi à formuler 3 règles de sécurité courtes pour mon usage de Claude, à partir de ceci : [ce que tu partages et ce que tu fais avec Claude]. Une règle = une phrase." }
      ] }
  ];
})();
