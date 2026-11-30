/* Contenu de l'appli : modules, leçons, glossaire, défis. Modifiable à la main. */
window.DATA = {
  version: 1,
  modules: [
    { id: "m1", ligne: "l1", titre: "Comment fonctionne Claude", court: "Fonctionnement",
      resume: "Tokens, contexte, limites : comprendre ce qui se passe sous le capot.",
      lessons: [
        { id: "1.1", titre: "Les tokens, le compteur invisible", duree: 4,
          objectif: "Savoir ce qu'est un token et pourquoi il pilote le coût et la longueur.",
          sections: [
            "<p>Claude ne lit pas des mots : il lit des <strong>tokens</strong>. Un token est un morceau de texte. Ça peut être un mot entier, une syllabe, une ponctuation.</p><p>Repère simple : en anglais, un token vaut en moyenne les trois quarts d'un mot. En français, les mots sont souvent plus longs et accentués, donc ils coûtent un peu plus de tokens.</p>",
            "<h2>Pourquoi ça compte</h2><ul><li>Tout ce que tu envoies <em>et</em> tout ce que Claude répond se compte en tokens.</li><li>Ta limite d'usage (ou la facture, avec l'API) dépend de ce total.</li><li>À chaque nouveau message, la conversation précédente est relue : elle compte à nouveau.</li></ul><div class=\"callout\"><p>Retiens : plusieurs conversations courtes et ciblées coûtent moins qu'une seule conversation interminable.</p></div>"
          ],
          exercice: { consigne: "Ouvre l'outil Tokens de l'appli, colle un de tes prompts habituels et note le résultat. Puis envoie ce prompt à Claude :",
            prompt: "Explique-moi en 5 lignes ce qu'est un token, avec une analogie tirée du train. Puis donne-moi 3 astuces concrètes pour économiser des tokens dans mes conversations.",
            criteres: ["J'ai testé un de mes prompts dans l'outil Tokens", "J'ai obtenu une analogie que je comprends", "Je sais dire pourquoi une longue conversation coûte plus"] },
          quiz: [
            { q: "Qu'est-ce qu'un token ?", o: ["Exactement un mot", "Un morceau de texte, parfois un mot, parfois une syllabe", "Une lettre de l'alphabet", "Un mot de passe"], b: 1, e: "Les mots sont découpés en morceaux. Un mot courant fait souvent un seul token, un mot rare en fait plusieurs." },
            { q: "Pourquoi une très longue conversation consomme-t-elle plus ?", o: ["Claude se fatigue", "L'historique est relu à chaque message et compte à nouveau", "Les mots longs coûtent plus cher", "Elle passe sur un autre modèle"], b: 1, e: "Plus l'historique grossit, plus chaque nouveau message pèse lourd." }
          ], termes: ["token", "contexte"] },
        { id: "1.2", titre: "Le contexte, la mémoire de travail", duree: 4,
          objectif: "Comprendre ce que Claude « voit » et comment éviter qu'il s'embrouille.",
          sections: [
            "<p>La <strong>fenêtre de contexte</strong>, c'est tout ce que Claude a sous les yeux à un instant donné : tes messages, ses réponses, les fichiers joints, les instructions. Cette fenêtre est limitée.</p><p>Par défaut, Claude ne se souvient pas d'une conversation à l'autre, sauf si une fonction de mémoire est activée. Dans une même conversation, il ne voit que ce qui est dans la fenêtre.</p>",
            "<h2>Quand ça se complique</h2><p>Plus la conversation s'allonge, plus il y a de bruit : de vieilles consignes se mélangent aux nouvelles. La qualité des réponses peut baisser.</p><ul><li>Une conversation par sujet.</li><li>Recolle les infos importantes au lieu de supposer qu'il s'en souvient.</li><li>Quand ça s'embrouille, demande un résumé et repars de zéro.</li></ul><div class=\"callout\"><p>Une conversation neuve avec un bon résumé vaut mieux qu'une conversation de 200 messages.</p></div>"
          ],
          exercice: { consigne: "Dans une de tes longues conversations, envoie :",
            prompt: "Résume notre conversation en 10 lignes maximum pour que je puisse la reprendre dans une nouvelle conversation : objectif, décisions prises, points encore ouverts.",
            criteres: ["J'ai obtenu un résumé exploitable", "Je l'ai collé dans une nouvelle conversation", "Claude a repris le fil sans que je réexplique tout"] },
          quiz: [
            { q: "La fenêtre de contexte, c'est…", o: ["Le menu des modèles", "Tout ce que Claude a sous les yeux à un instant donné", "L'historique de tous mes chats", "La taille de l'écran"], b: 1, e: "C'est sa mémoire de travail : messages, réponses, fichiers et consignes en cours." },
            { q: "Une conversation devient longue et confuse. Le meilleur réflexe ?", o: ["Continuer en espérant", "Demander un résumé et repartir dans une nouvelle conversation", "Écrire en majuscules", "Changer d'appareil"], b: 1, e: "Un résumé propre remet les idées au clair et libère de la place." }
          ], termes: ["fenetre", "contexte"] },
        { id: "1.3", titre: "Hallucinations et limites", duree: 4,
          objectif: "Repérer quand Claude peut se tromper et vérifier au bon endroit.",
          sections: [
            "<p>Claude peut produire une réponse <strong>fausse mais très convaincante</strong> : on appelle ça une hallucination. Il ne ment pas exprès : il génère le texte le plus plausible, même quand il ne sait pas.</p>",
            "<h2>Où le risque est le plus fort</h2><ul><li>Chiffres précis, dates, statistiques.</li><li>Citations et sources.</li><li>Événements récents ou sujets très pointus.</li></ul><h2>Tes réflexes</h2><ul><li>Active la recherche web ou fournis le document source.</li><li>Demande-lui de signaler ce dont il n'est pas sûr.</li><li>Vérifie toujours un chiffre ou un fait qui compte vraiment.</li></ul><div class=\"callout\"><p>Plus la réponse est précise et importante, plus tu vérifies.</p></div>"
          ],
          exercice: { consigne: "Après une réponse qui contient des faits ou des chiffres, envoie :",
            prompt: "Pour ta dernière réponse, sépare : 1) ce dont tu es sûr, 2) ce dont tu es moins sûr, 3) ce que je dois vérifier ailleurs, avec où le vérifier.",
            criteres: ["J'ai obtenu les trois listes", "J'ai vérifié au moins un point ailleurs", "Je sais où Claude risque de se tromper"] },
          quiz: [
            { q: "Une hallucination, c'est…", o: ["Un bug d'affichage", "Une réponse fausse présentée avec assurance", "Une réponse trop longue", "Un message d'erreur"], b: 1, e: "Le texte est plausible et sûr de lui, mais le fait est inventé ou erroné." },
            { q: "Claude te donne un chiffre précis qui compte pour une décision. Tu fais quoi ?", o: ["Tu le crois, il a l'air sûr", "Tu vérifies dans une source fiable", "Tu redemandes la même chose cinq fois", "Tu ignores le chiffre"], b: 1, e: "Les chiffres précis sont la zone à risque : on recoupe avec la source." }
          ], termes: ["hallucination"] }
      ] },
    { id: "m2", ligne: "l2", titre: "Prompting pro", court: "Prompts",
      resume: "Écrire des demandes précises pour obtenir du sérieux, pas du « cheap ».",
      lessons: [
        { id: "2.1", titre: "Anatomie d'un bon prompt", duree: 5,
          objectif: "Structurer une demande avec cinq ingrédients.",
          sections: [
            "<p>« Fais-moi un script YouTube » laisse Claude deviner tout le reste : sujet, public, ton, durée. Il comble les trous avec du générique. C'est la source n°1 des résultats médiocres.</p><h2>Les cinq ingrédients</h2><ul><li><strong>Contexte</strong> : qui tu es, pour qui, dans quel but.</li><li><strong>Objectif</strong> : ce que tu veux obtenir, en une phrase.</li><li><strong>Données</strong> : la matière que tu fournis.</li><li><strong>Format</strong> : liste, tableau, 200 mots, étapes…</li><li><strong>Contraintes</strong> : ton, longueur, ce qu'il faut éviter.</li></ul>",
            "<h2>Avant / après</h2><p><em>Avant :</em> « Fais-moi un script YouTube. »</p><p><em>Après :</em> « Je gère une chaîne sur le voyage en train en Europe, public de 18 à 30 ans. Écris le script d'une vidéo de 8 minutes sur les trajets de nuit. Format : intro accrocheuse de 15 secondes, 3 parties, conclusion. Ton direct, sans exagération. »</p><div class=\"callout\"><p>Un bon prompt, c'est un brief que tu pourrais donner à un freelance qui ne te connaît pas.</p></div>"
          ],
          exercice: { consigne: "Choisis une vraie tâche et remplis ce modèle avant de l'envoyer :",
            prompt: "Contexte : je gère [ton projet], public [qui].\nObjectif : [ce que je veux obtenir].\nDonnées : [ce que je te fournis].\nFormat : [liste, tableau, nombre de mots…].\nContraintes : [ton, ce qu'il faut éviter].",
            criteres: ["J'ai rempli les cinq champs", "J'ai comparé avec ma façon habituelle de demander", "Le résultat est plus précis que d'habitude"] },
          quiz: [
            { q: "Pourquoi « Fais-moi un script YouTube » donne un résultat médiocre ?", o: ["Claude ne sait pas écrire de scripts", "Trop de choses sont laissées à deviner", "Il faut écrire en anglais", "La phrase est trop courte pour être lue"], b: 1, e: "Sans contexte ni contraintes, Claude comble avec du générique." },
            { q: "Lequel n'est PAS l'un des cinq ingrédients ?", o: ["Contexte", "Format", "Politesse", "Contraintes"], b: 2, e: "Être poli est agréable, mais ça n'améliore pas la précision de la demande." }
          ], termes: ["prompt"] },
        { id: "2.2", titre: "Exemples et contraintes", duree: 4,
          objectif: "Guider Claude avec des exemples et des interdits clairs.",
          sections: [
            "<p>Montrer vaut mieux que décrire. Donne un ou deux <strong>exemples</strong> de ce que tu aimes : Claude imite le style, la longueur et le ton bien mieux qu'avec une description vague.</p>",
            "<h2>Dire ce que tu ne veux pas</h2><p>Les contraintes négatives sont puissantes : « sans emojis », « pas de phrases creuses », « pas de dégradés violets ». Elles évitent le réflexe générique.</p><h2>Rendre les contraintes vérifiables</h2><p>« Court » est flou. « 60 caractères maximum » se vérifie. Préfère toujours le chiffré.</p><div class=\"callout\"><p>Exemple + interdit + chiffre : trois leviers simples pour sortir du générique.</p></div>"
          ],
          exercice: { consigne: "Fournis un exemple que tu aimes, puis envoie :",
            prompt: "Voici un titre que j'aime : « [ton exemple] ».\nPropose 10 titres dans le même esprit.\nContraintes : 60 caractères maximum, aucun mensonge ni exagération, pas d'emoji.",
            criteres: ["J'ai donné un exemple réel", "J'ai mis au moins une contrainte chiffrée", "Les résultats imitent bien le style de mon exemple"] },
          quiz: [
            { q: "Quelle contrainte est la plus utile ?", o: ["« Fais court »", "« 60 caractères maximum »", "« Fais bien »", "« Sois créatif »"], b: 1, e: "Une contrainte chiffrée se vérifie et laisse moins de place à l'interprétation." },
            { q: "À quoi sert un exemple dans un prompt ?", o: ["À remplir la page", "À montrer le style et le format attendus", "À ralentir Claude", "À changer de modèle"], b: 1, e: "Claude s'aligne sur l'exemple : ton, structure, longueur." }
          ], termes: ["prompt"] },
        { id: "2.3", titre: "Itérer et demander un plan", duree: 5,
          objectif: "Construire par étapes au lieu de viser le parfait du premier coup. Mini-projet : le brief d'une appli pro.",
          sections: [
            "<p>Le premier résultat n'est presque jamais le bon, et c'est normal. <strong>Itérer</strong>, c'est corriger une chose à la fois : « garde tout, change seulement la page d'accueil ».</p><p>Pour une tâche longue, demande d'abord un <strong>plan</strong> : tu corriges la direction avant que Claude ne fabrique tout.</p>",
            "<h2>Mini-projet : le brief d'une appli pro</h2><p>« Fais-moi une appli » laisse Claude décider de tout : design, structure, fonctions. D'où les applis qui se ressemblent. À la place, laisse-le te questionner, puis valide un plan.</p><ul><li>Qu'il pose ses questions d'abord.</li><li>Qu'il propose un plan en étapes.</li><li>Qu'il te montre un seul écran avant de continuer.</li></ul><div class=\"callout\"><p>Tu pilotes la direction, Claude exécute. C'est le vrai changement de niveau.</p></div>"
          ],
          exercice: { consigne: "Pour ta prochaine appli, envoie ceci en remplaçant la description :",
            prompt: "Avant de coder quoi que ce soit, pose-moi toutes les questions nécessaires jusqu'à être sûr à 95 % de comprendre ce que je veux. Ensuite propose un plan en 5 étapes et attends mon accord. Montre-moi d'abord un seul écran.\nAppli : [décris ton idée en 3 phrases].",
            criteres: ["Claude m'a posé des questions avant de coder", "J'ai validé un plan avant la construction", "J'ai vu un seul écran avant le reste"] },
          quiz: [
            { q: "Pourquoi demander un plan avant de construire ?", o: ["Pour retarder le travail", "Pour corriger la direction avant que tout soit fabriqué", "Parce que Claude est lent", "Pour économiser du papier"], b: 1, e: "Corriger un plan coûte presque rien. Corriger une appli entière coûte cher." },
            { q: "Ton résultat est bon à 80 %. Que fais-tu ?", o: ["Tout recommencer", "Demander de corriger seulement ce qui ne va pas", "Changer de sujet", "Abandonner"], b: 1, e: "Itérer par petites corrections ciblées garde ce qui marche." }
          ], termes: ["iterer"] }
      ] },
    { id: "m3", ligne: "l3", titre: "Claude Code", court: "Claude Code",
      resume: "Travailler avec Claude directement dans tes projets, sans tout copier-coller.",
      lessons: [
        { id: "3.1", titre: "C'est quoi, et premier lancement", duree: 5,
          objectif: "Comprendre ce que fait Claude Code et comment le démarrer.",
          sections: [
            "<p>Claude Code est un assistant qui travaille <strong>dans ton dossier de projet</strong>. Il peut lire tes fichiers, les modifier et lancer des commandes, avec ta permission. Un chat classique, lui, ne voit que ce que tu colles.</p><p>Il existe en terminal, mais aussi dans d'autres interfaces selon les versions. La page officielle décrit les options à jour.</p>",
            "<h2>Démarrer</h2><ul><li>Suis la page d'installation officielle : <a href=\"https://docs.claude.com\" target=\"_blank\" rel=\"noopener\">docs.claude.com</a>. La méthode change avec le temps, on ne la recopie pas ici.</li><li>Ouvre un terminal dans le dossier du projet et tape <code>claude</code>.</li><li>Claude demande l'autorisation avant d'agir. Lis ce qu'il propose.</li></ul><div class=\"callout\"><p>Règle d'or : ne valide jamais une action que tu n'as pas comprise. Demande-lui d'expliquer.</p></div>"
          ],
          exercice: { consigne: "Envoie à Claude, en précisant ton ordinateur :",
            prompt: "Explique-moi pas à pas, comme à un débutant complet qui n'a jamais ouvert un terminal, comment installer et lancer Claude Code sur [Windows / Mac]. Une étape = une action. Dis-moi ce que je dois voir à l'écran après chaque étape.",
            criteres: ["J'ai compris ce qu'est un terminal", "J'ai lu la page d'installation officielle", "Je sais ce que Claude Code peut faire de plus qu'un chat"] },
          quiz: [
            { q: "Quelle différence avec un chat classique ?", o: ["Aucune", "Il travaille dans ton dossier de projet et peut modifier des fichiers", "Il est plus poli", "Il fonctionne sans internet"], b: 1, e: "Il accède à ton projet (avec ta permission) au lieu de dépendre du copier-coller." },
            { q: "Claude te propose une action que tu ne comprends pas. Tu…", o: ["Valides pour aller vite", "Lui demandes d'expliquer avant de valider", "Fermes tout", "Réinstalles"], b: 1, e: "Tu gardes la main : on comprend avant d'autoriser." }
          ], termes: ["claudecode"] },
        { id: "3.2", titre: "CLAUDE.md, la mémoire du projet", duree: 4,
          objectif: "Donner une fois pour toutes tes règles à Claude Code.",
          sections: [
            "<p><strong>CLAUDE.md</strong> est un simple fichier texte à la racine du projet. Claude Code le lit au début d'une session. Tu y notes ce qu'il doit toujours savoir.</p><p>La commande <code>/init</code> peut en générer un premier brouillon à partir de ton projet.</p>",
            "<h2>Que mettre dedans</h2><ul><li>Le but du projet, en deux phrases.</li><li>Les règles de design et de style.</li><li>Tes règles de travail : « pose des questions si c'est ambigu ».</li><li>Ce qu'il ne doit jamais faire.</li></ul><p>Garde-le court : un fichier trop long dilue les consignes importantes.</p><div class=\"callout\"><p>CLAUDE.md, c'est le brief permanent. Tu l'écris une fois, il sert à chaque session.</p></div>"
          ],
          exercice: { consigne: "Envoie ce prompt avec ton projet :",
            prompt: "Écris un CLAUDE.md de 20 lignes maximum pour mon projet [description]. Inclure : but du projet, règles de design (pas de style générique), règles de travail (poser des questions si ambigu, montrer un écran avant de continuer), et ce qu'il ne faut jamais faire.",
            criteres: ["J'ai un CLAUDE.md de 20 lignes maximum", "Il contient mes règles de design", "Je l'ai placé à la racine d'un projet"] },
          quiz: [
            { q: "À quoi sert CLAUDE.md ?", o: ["À stocker les mots de passe", "À donner des consignes permanentes à Claude Code", "À sauvegarder l'appli", "À installer des plugins"], b: 1, e: "C'est ton brief permanent, relu à chaque session." },
            { q: "Quelle longueur viser ?", o: ["Le plus long possible", "Court et précis", "Une seule ligne", "Peu importe"], b: 1, e: "Trop long, il dilue les consignes. Court et précis, il est suivi." }
          ], termes: ["claudemd"] },
        { id: "3.3", titre: "Mode plan et gestion de session", duree: 5,
          objectif: "Garder le contrôle sur les longues tâches et éviter la dérive.",
          sections: [
            "<p>Le <strong>mode plan</strong> laisse Claude explorer ton projet et proposer un plan <em>sans rien modifier</em>. Tu lis, tu corriges, puis tu autorises l'exécution. Dans le terminal, Maj+Tab permet de changer de mode : vérifie dans ta version.</p>",
            "<h2>Garder une session saine</h2><ul><li><code>/clear</code> : repart d'une page blanche entre deux tâches sans lien.</li><li><code>/compact</code> : résume la conversation pour libérer du contexte.</li><li>Une tâche = une session. Mélanger les sujets l'embrouille.</li></ul><div class=\"callout\"><p>Plan d'abord, exécution ensuite, et un point de contrôle après chaque grosse étape.</p></div>"
          ],
          exercice: { consigne: "Dans Claude Code, passe en mode plan puis envoie :",
            prompt: "Propose-moi un plan pour [une petite modification de mon projet]. Liste les fichiers que tu comptes toucher, les risques, et comment je peux vérifier que c'est réussi. Ne modifie rien tant que je n'ai pas validé.",
            criteres: ["Claude a proposé un plan sans rien modifier", "J'ai corrigé le plan avant l'exécution", "J'ai utilisé /clear ou /compact au moins une fois"] },
          quiz: [
            { q: "Que fait le mode plan ?", o: ["Il modifie tout très vite", "Il propose un plan sans rien modifier", "Il supprime l'historique", "Il active la recherche web"], b: 1, e: "Tu valides la direction avant qu'une seule ligne soit changée." },
            { q: "Tu enchaînes une tâche sans rapport avec la précédente. Que faire ?", o: ["Continuer dans la même session", "Utiliser /clear pour repartir propre", "Redémarrer l'ordinateur", "Rien"], b: 1, e: "Une tâche par session évite que le vieux contexte pollue la nouvelle." }
          ], termes: ["modeplan", "contexte"] }
      ] }
  ],

  objectifs: [
    { id: "g1", titre: "Comprendre les tokens", detail: "Ce que Claude lit et ce que ça coûte.", ligne: "l1", lecon: "1.1" },
    { id: "g2", titre: "Écrire des prompts qui sortent du lot", detail: "Cinq ingrédients pour des réponses précises.", ligne: "l2", lecon: "2.1" },
    { id: "g3", titre: "Faire une appli qui n'a pas l'air cheap", detail: "Plan, questions, un écran à la fois.", ligne: "l2", lecon: "2.3" },
    { id: "g4", titre: "Maîtriser Claude Code", detail: "Travailler directement dans tes projets.", ligne: "l3", lecon: "3.1" },
    { id: "g5", titre: "Automatiser mes vidéos", detail: "Scripts, voix, montage, publication.", ligne: "l2", lecon: "2.2", bientot: "Module 6, prévu en version 2" }
  ],

  glossaire: {
    token: ["Token", "Morceau de texte que Claude lit ou écrit : un mot, une syllabe ou une ponctuation. Tout se compte en tokens."],
    contexte: ["Contexte", "Tout ce que Claude a sous les yeux dans la conversation en cours : messages, réponses, fichiers, consignes."],
    fenetre: ["Fenêtre de contexte", "La limite de ce que Claude peut garder en tête en même temps. Quand elle se remplit, la qualité peut baisser."],
    prompt: ["Prompt", "La demande que tu envoies à Claude. Plus il est précis, plus la réponse l'est."],
    hallucination: ["Hallucination", "Réponse fausse présentée avec assurance. Se vérifie surtout sur les chiffres, citations et sujets pointus."],
    iterer: ["Itérer", "Améliorer par petites corrections successives au lieu de tout refaire."],
    claudecode: ["Claude Code", "Assistant qui travaille dans ton dossier de projet : il lit, modifie des fichiers et lance des commandes avec ta permission."],
    claudemd: ["CLAUDE.md", "Fichier texte à la racine d'un projet, avec les consignes permanentes que Claude Code relit à chaque session."],
    modeplan: ["Mode plan", "Mode où Claude Code propose un plan sans rien modifier, pour que tu valides avant l'exécution."],
    skill: ["Skill", "Dossier d'instructions qui apprend à Claude à bien faire une tâche précise (module 4, version 2)."],
    mcp: ["MCP", "Standard qui permet à Claude de se connecter à tes outils et applis (module 4, version 2)."],
    plugin: ["Plugin", "Paquet qui regroupe des skills et des connexions à installer d'un coup (module 4, version 2)."],
    pwa: ["PWA", "Site web installable sur téléphone, qui peut marcher hors ligne. C'est le cas de cette appli."],
    depot: ["Dépôt (repo)", "Le dossier de ton projet sur GitHub, avec tout l'historique des modifications."],
    ghpages: ["GitHub Pages", "Service gratuit de GitHub qui met en ligne un site à partir d'un dépôt."]
  },

  defis: [
    "Réécris un de tes prompts habituels avec les cinq ingrédients et compare les deux résultats.",
    "Demande à Claude de critiquer sa propre réponse, puis fais corriger le point le plus faible.",
    "Crée un CLAUDE.md pour l'un de tes projets existants.",
    "Prends une appli que tu trouves cheap et fais-la refaire avec le prompt design. Note l'avant-après dans le carnet.",
    "Résume une longue conversation et reprends-la proprement dans une nouvelle.",
    "Teste le mode plan sur une petite modification et corrige le plan avant l'exécution."
  ],

  galerie: [
    { titre: "Une appli de suivi de voyages", avant: "Fais-moi une appli pour suivre mes voyages.", apres: "Avant de coder, pose-moi tes questions. Appli mobile pour suivre mes trajets : carte en page principale, un trajet = une ligne colorée, mode sombre, aucune carte blanche identique empilée, zones tactiles de 44 px minimum. Montre d'abord l'accueil seul.", effet: "Une identité visuelle et une structure choisies, au lieu du modèle générique." },
    { titre: "Un script vidéo", avant: "Écris un script sur les trains de nuit.", apres: "Je gère une chaîne sur le voyage en train, public 18-30 ans. Script de 8 minutes sur les trains de nuit : intro de 15 secondes, 3 parties, conclusion. Ton direct, sans exagération, sans formule d'intro habituelle.", effet: "Une structure, un public et un ton, donc un texte utilisable." },
    { titre: "Un résumé de document", avant: "Résume ce document.", apres: "Résume ce document pour quelqu'un qui n'a que 2 minutes. 5 points maximum, une phrase chacun, et termine par la seule décision à prendre.", effet: "Un format et une limite, donc un résumé qui sert à quelque chose." }
  ],

  checklist: [
    "L'appli s'affiche bien sur petit mobile, grand mobile et ordinateur",
    "Une seule action principale par écran",
    "Les zones tactiles font au moins 44 px",
    "Le mode sombre est lisible (pas une simple inversion)",
    "Aucune faute dans les textes",
    "Les icônes viennent d'une seule famille, pas d'emojis",
    "Chaque écran vide explique quoi faire",
    "Les messages d'erreur disent quoi corriger",
    "Les données sont sauvegardées après un rechargement",
    "J'ai testé sans connexion si l'appli est censée marcher hors ligne"
  ],

  veille: [
    { titre: "Ce qui fonctionne le mieux en anglais", texte: "Les vidéos orientées résultat dominent. Un cours complet de 4 heures « Build & Sell » dépasse 2,3 millions de vues, et une vidéo sur la création de contenu avec Claude Code et HeyGen atteint environ 1,6 million." },
    { titre: "Ce qui fonctionne en français", texte: "Les formations gratuites longues sont en tête : une prise en main d'environ 1h30, puis un cours de 4h30 « de débutant à pro ». La chaîne la plus citée comme référence gratuite est Melvynx." },
    { titre: "Ce que le public cherche", texte: "Des projets concrets, de l'automatisation de contenu et des résultats rapides, plus que de la théorie. C'est pour ça que chaque leçon se termine par un exercice réel." }
  ],
  veilleDate: "30 novembre 2026"
};
