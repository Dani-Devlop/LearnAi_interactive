// v6 W-2: native lesson title + goal for locale fr.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "mpl-01-what-is-matplotlib": {
  "g": "À la fin de cette leçon, tu sais ce qu'est Matplotlib et ce que signifie une librairie, et tu dessines ton premier graphique en quelques lignes de code.",
  "t": "Découvrir Matplotlib"
 },
 "mpl-02-line-chart": {
  "g": "Tu transformes une semaine de températures en courbe et comprends en profondeur le rôle des axes horizontal et vertical.",
  "t": "Le simple graphique en courbe"
 },
 "mpl-03-labels-legend": {
  "g": "Tu transformes un graphique nu en un graphique complet et lisible : titre, étiquettes d'axes, légende et grille.",
  "t": "Titre, étiquettes, légende et grille"
 },
 "mpl-04-bar-chart": {
  "g": "Tu dessines des diagrammes en barres pour comparer des choses distinctes comme les ventes mensuelles et tu comprends où les barres battent les courbes.",
  "t": "Le diagramme en barres"
 },
 "mpl-05-scatter": {
  "g": "Tu utilises un nuage de points pour trouver la relation entre deux quantités, comme les heures d'étude et les notes.",
  "t": "Le nuage de points"
 },
 "mpl-06-histogram": {
  "g": "Tu comprends ce qui distingue un histogramme d'un diagramme en barres et tu dessines la distribution des notes de la classe.",
  "t": "L'histogramme"
 },
 "mpl-07-pie-chart": {
  "g": "Tu montres la part de chaque morceau du tout avec un camembert, comme répartir les 24 heures d'une journée.",
  "t": "Le diagramme circulaire"
 },
 "mpl-08-subplots": {
  "g": "Tu arranges plusieurs graphiques sur une page avec subplots et tu commandes chaque cellule séparément via ax.",
  "t": "Plusieurs graphiques avec subplots"
 },
 "mpl-09-styles-colormap": {
  "g": "Tu rends tes graphiques professionnels avec des styles et des couleurs, et tu apprends comment une colormap traduit des nombres en couleurs.",
  "t": "Styles, couleurs et colormaps"
 },
 "mpl-10-project-dashboard": {
  "g": "Tu réunis tout le cours dans un vrai projet : un tableau de bord avec quatre graphiques sur une seule page.",
  "t": "Projet : un tableau de bord 2x2 avec subplots"
 },
 "mpl-11-3d-plots": {
  "g": "Avec le module mpl_toolkits.mplot3d, tu ajoutes le troisième axe et plantes tes points dans l'espace 3D.",
  "t": "Graphiques 3D avec mpl_toolkits.mplot3d"
 },
 "mpl-12-animation": {
  "g": "Tu comprends comment une animation est construite et, avec FuncAnimation, tu en crées une vraie et imprimes son nombre d'images.",
  "t": "Animation avec FuncAnimation"
 },
 "mpl-13-box-violin": {
  "g": "À la fin de cette leçon, tu vois quartiles et valeurs aberrantes avec boxplot, tu calcules les quartiles avec percentile et tu montres la forme d'une distribution avec violinplot.",
  "t": "Boîtes à moustaches et violons"
 },
 "mpl-14-errorbar": {
  "g": "À la fin de cette leçon, tu dessines l'incertitude avec errorbar, tu calcules les bornes haute/basse avec NumPy et tu comprends pourquoi un graphique sans erreurs ment parfois.",
  "t": "Barres d'erreur : sois honnête"
 },
 "mpl-15-imshow-contour": {
  "g": "À la fin de cette leçon, tu vois un tableau 2-D comme une image avec imshow, tu dessines des lignes de niveau avec contour et tu comprends ce qu'est un pixel.",
  "t": "Images et courbes de niveau"
 },
 "mpl-16-grid-spines": {
  "g": "À la fin de cette leçon, tu ajoutes des lignes guides avec grid, tu éteins les arêtes superflues et tu fixes les axes avec set_xlim.",
  "t": "Grille et arêtes (spines)"
 },
 "mpl-17-annotate": {
  "g": "À la fin de cette leçon, tu marques le point clé d'un graphique avec annotate et une flèche, et tu places du texte simple avec ax.text.",
  "t": "Annotations et flèches"
 },
 "mpl-18-savefig": {
  "g": "À la fin de cette leçon, tu enregistres un graphique en PNG et SVG avec savefig, tu règles le dpi et tu connais bbox_inches='tight' pour rogner le blanc superflu.",
  "t": "Enregistrer des graphiques dans des fichiers"
 },
 "mpl-19-twinx": {
  "g": "À la fin de cette leçon, tu construis un second axe avec twinx, tu compares deux unités différentes sur un même graphique et tu donnes à chaque courbe sa couleur.",
  "t": "Deux axes y avec twinx"
 },
 "mpl-20-project-scientific-figure": {
  "g": "À la fin de ce projet, tu construis une figure scientifique à trois panneaux : courbe, barres et nuage avec subplots, un titre commun via suptitle, l'espacement ajusté et une sauvegarde finale en dpi — prête à envoyer à un professeur ou à une équipe.",
  "t": "Projet : une figure scientifique multi-panneaux"
 },
 "numpy-01-what-is-numpy": {
  "g": "Comprends ce qu'est NumPy et pourquoi ses tableaux gèrent les nombres bien plus vite que les listes Python.",
  "t": "Qu'est-ce que NumPy ?"
 },
 "numpy-02-create-array": {
  "g": "Apprends à transformer une simple liste Python en tableau NumPy et à inspecter son type.",
  "t": "Créer un tableau avec np.array"
 },
 "numpy-03-2d-arrays": {
  "g": "Construis un tableau 2-D et lis sa shape et son dtype.",
  "t": "Tableaux 2D et matrices"
 },
 "numpy-04-indexing-slicing": {
  "g": "Atteins des éléments précis par indexation et prends une portion continue du tableau avec le slicing.",
  "t": "Indexation et slicing"
 },
 "numpy-05-math-operations": {
  "g": "Effectue addition, multiplication et puissance sur un tableau entier et comprends en quoi les listes Python diffèrent.",
  "t": "Opérations mathématiques élément par élément"
 },
 "numpy-06-reshape": {
  "g": "Transforme un tableau 1-D en matrice avec reshape et apprends la règle d'or des dimensions.",
  "t": "Changer la forme avec reshape"
 },
 "numpy-07-special-arrays": {
  "g": "Utilise quatre fabriques de tableaux toutes prêtes pour construire des tableaux sans taper une liste.",
  "t": "Tableaux spéciaux : zeros, ones, arange, linspace"
 },
 "numpy-08-copy-view": {
  "g": "Comprends pourquoi modifier un slice peut changer le tableau d'origine et comment copy l'évite.",
  "t": "Copie ou vue"
 },
 "numpy-09-broadcasting": {
  "g": "Effectue des opérations entre tableaux de formes différentes grâce au broadcasting.",
  "t": "Broadcasting : opérations entre formes différentes"
 },
 "numpy-10-boolean-masks": {
  "g": "Construis un masque avec une condition comme a > 5 et ne garde que les éléments voulus.",
  "t": "Filtrer avec des masques booléens"
 },
 "numpy-11-statistics": {
  "g": "Calcule moyenne, min, max, écart-type et argmax sur un tableau.",
  "t": "Fonctions statistiques en NumPy"
 },
 "numpy-12-ufuncs": {
  "g": "Comprends ce qu'est une ufunc et pourquoi des fonctions comme np.sqrt et np.floor battent les boucles Python.",
  "t": "Fonctions universelles (ufuncs)"
 },
 "numpy-13-structured-arrays": {
  "g": "Utilise un dtype personnalisé pour construire un tableau dont les éléments sont des enregistrements à plusieurs champs.",
  "t": "Tableaux structurés"
 },
 "numpy-14-vectorization": {
  "g": "Remplace une boucle for par des opérations sur le tableau entier et mesure l'écart de vitesse.",
  "t": "Vectorisation et optimisation"
 },
 "numpy-15-project-monte-carlo": {
  "g": "Estime le nombre pi en lançant au hasard des milliers de fléchettes dans un carré.",
  "t": "Projet : estimer pi par Monte-Carlo"
 },
 "numpy-16-dtype": {
  "g": "À la fin de cette leçon, tu comprends que chaque tableau a un dtype uniforme, tu sais le choisir à la création, le changer avec astype, et calculer combien d'octets mange un tableau.",
  "t": "dtype : types de données et mémoire"
 },
 "numpy-17-where": {
  "g": "À la fin de cette leçon, tu maîtrises les trois visages de np.where : construire un nouveau tableau depuis deux branches, trouver les index où une condition est vraie, et localiser le plus grand membre.",
  "t": "np.where : sélection conditionnelle"
 },
 "numpy-18-fancy-indexing": {
  "g": "À la fin de cette leçon, tu peux saisir plusieurs membres choisis d'un coup avec une liste d'index, les réordonner, et viser lignes et colonnes en même temps dans un tableau 2-D.",
  "t": "Indexation avancée (fancy indexing)"
 },
 "numpy-19-transpose": {
  "g": "À la fin de cette leçon, tu échanges lignes et colonnes avec .T, tu prédis la forme du résultat et tu transformes un vecteur 1-D en vraie colonne.",
  "t": "Transposer et fabriquer des colonnes"
 },
 "numpy-20-concat-stack": {
  "g": "À la fin de cette leçon, tu colles des tableaux avec concatenate le long de n'importe quel axe, tu connais la différence entre vstack et hstack et tu reconnais la règle de compatibilité des formes.",
  "t": "Concaténer et empiler des tableaux"
 },
 "numpy-21-axis": {
  "g": "À la fin de cette leçon, tu retiens axis=0 contre axis=1 en une phrase et choisis la bonne direction pour chaque question (par colonne ? par ligne ?).",
  "t": "axis : la direction du calcul"
 },
 "numpy-22-compare-logic": {
  "g": "À la fin de cette leçon, tu transformes des comparaisons case à case en tableaux bool, tu résumes avec all/any et tu bâtis des conditions combinées avec & et |.",
  "t": "Comparaison et logique vectorisées"
 },
 "numpy-23-sort-search": {
  "g": "À la fin de cette leçon, tu tries des tableaux avec np.sort et np.argsort (en obtenant l'ordre des index) et tu trouves où un nombre s'insérerait dans un tableau trié avec np.searchsorted.",
  "t": "Trier et chercher"
 },
 "numpy-24-unique-sets": {
  "g": "À la fin de cette leçon, tu extrais les membres uniques AVEC leurs comptes et tu construis union/intersection/différence de deux ensembles de nombres avec les fonctions 1d.",
  "t": "unique et opérations d'ensembles"
 },
 "numpy-25-random": {
  "g": "À la fin de cette leçon, tu lances des dés avec default_rng, tu tires des décimales et tu comprends pourquoi une graine rend les résultats reproductibles — la clé des tests scientifiques et des simulations.",
  "t": "Nombres aléatoires avec une graine"
 },
 "numpy-26-save-load": {
  "g": "À la fin de cette leçon, tu ranges un tableau dans un fichier binaire npy avec np.save, tu le récupères avec np.load et tu utilises np.savetxt/np.loadtxt pour partager avec le monde extérieur.",
  "t": "Sauvegarder et charger des tableaux"
 },
 "numpy-27-linalg": {
  "g": "À la fin de cette leçon, tu résous un système 2x2 avec np.linalg.solve, tu obtiens la longueur d'un vecteur avec norm et tu comprends le vecteur inconnu de l'équation matricielle Ax=b.",
  "t": "Algèbre linéaire : résoudre des systèmes d'équations"
 },
 "numpy-28-einsum": {
  "g": "À la fin de cette leçon, tu connais trois motifs einsum très utilisés : produit matriciel, matrice fois vecteur et trace ; et tu comprends la logique « index répété signifie somme ».",
  "t": "einsum : un langage compact pour le calcul"
 },
 "numpy-29-project-grades": {
  "g": "À la fin de ce projet, tu traites entièrement le bulletin de deux élèves : la moyenne de chacun, le maximum de chaque matière, la moyenne générale et une courbe équitable avec axis et keepdims — le tout en quelques lignes, sans aucune boucle.",
  "t": "Projet : bulletins scolaires avec NumPy"
 },
 "pandas-01-what-is-pandas": {
  "g": "Découvre la librairie Pandas et comprends pourquoi on l'utilise pour les données tabulaires.",
  "t": "Qu'est-ce que Pandas ?"
 },
 "pandas-02-series": {
  "g": "Construis une Series depuis une liste et reconnais ses parties : index, nom et dtype.",
  "t": "Series : une colonne de données dans Pandas"
 },
 "pandas-03-dataframe": {
  "g": "Construis un DataFrame depuis un dictionnaire et examine sa taille avec shape et len.",
  "t": "DataFrame : une vraie table de données"
 },
 "pandas-04-read-csv": {
  "g": "Comprends le format CSV et transforme des données en DataFrame avec read_csv et StringIO.",
  "t": "Lire des données depuis un CSV"
 },
 "pandas-05-select-columns": {
  "g": "Sélectionne une colonne comme Series et plusieurs colonnes comme un DataFrame plus petit.",
  "t": "Sélectionner des colonnes"
 },
 "pandas-06-loc-iloc": {
  "g": "Comprends la différence entre étiquette d'index et numéro de position, et prends n'importe quelle ligne ou cellule avec loc et iloc.",
  "t": "Sélectionner des lignes avec loc et iloc"
 },
 "pandas-07-filter-rows": {
  "g": "Choisis les lignes qui satisfont une condition et combine deux conditions avec &.",
  "t": "Filtrer des lignes avec une condition"
 },
 "pandas-08-sorting": {
  "g": "Trie une table selon une colonne dans l'un ou l'autre sens et reconstruis l'index ensuite.",
  "t": "Trier avec sort_values"
 },
 "pandas-09-groupby": {
  "g": "Groupe des lignes selon une colonne et calcule une somme ou une moyenne pour chaque groupe.",
  "t": "Grouper avec groupby"
 },
 "pandas-10-aggregation": {
  "g": "Comprends l'agrégation et obtiens plusieurs résumés d'un coup avec les fonctions prêtes et agg.",
  "t": "Fonctions d'agrégation : sum, mean, count et agg"
 },
 "pandas-11-missing-data": {
  "g": "Repère les cellules vides et choisis entre les remplir avec fillna ou supprimer des lignes avec dropna.",
  "t": "Valeurs manquantes : isna, fillna et dropna"
 },
 "pandas-12-project-sales": {
  "g": "Applique toutes les compétences du cours à une table de ventes réaliste et construis un rapport en trois lignes.",
  "t": "Projet : analyser des données de ventes"
 },
 "pandas-13-merge-join": {
  "g": "Couds deux tables sur une colonne partagée avec merge et empile plusieurs tables avec concat.",
  "t": "Combiner des tables avec merge et concat"
 },
 "pandas-14-pivot-table": {
  "g": "Transforme des données longues en résumé compact lignes-contre-colonnes et gère les cellules vides avec fill_value.",
  "t": "Tableaux croisés avec pivot_table"
 },
 "pandas-15-project-real-data": {
  "g": "Construis un dataset déterministe de 20 lignes et extrais-en de vrais résumés avec groupby et pivot_table.",
  "t": "Projet : analyser un jeu de données simulé"
 },
 "pandas-16-excel": {
  "g": "À la fin de cette leçon, tu écris une table dans un fichier xlsx puis la relis, tu choisis le nom de la feuille et tu sais quand Excel est le bon format d'échange.",
  "t": "Lire et écrire Excel"
 },
 "pandas-17-json-sql": {
  "g": "À la fin de cette leçon, tu vas et viens en JSON, tu construis une vraie base de données avec sqlite3 et tu vois le résultat d'une requête SQL atterrir directement dans un DataFrame.",
  "t": "JSON et SQL : deux autres portes"
 },
 "pandas-18-index-reset": {
  "g": "À la fin de cette leçon, tu transformes une colonne en index, tu récupères une valeur par étiquette avec loc et tu remets tout en numéros simples avec reset_index.",
  "t": "L'index : set_index et reset_index"
 },
 "pandas-19-dupes-dtypes": {
  "g": "À la fin de cette leçon, tu trouves et supprimes les lignes en double, tu inspectes les dtypes des colonnes et tu convertis les types pour préparer les données.",
  "t": "Doublons et dtypes"
 },
 "pandas-20-strings": {
  "g": "À la fin de cette leçon, tu travailles une colonne entière de texte avec l'accesseur .str : majuscules, longueur, slicing, remplacement et recherche — sans une seule boucle.",
  "t": "str : la boîte à outils du texte"
 },
 "pandas-21-apply-map": {
  "g": "À la fin de cette leçon, tu fais tourner ta propre fonction sur une colonne avec map, sur des lignes avec apply, et tu construis de nouvelles colonnes sans danger avec assign.",
  "t": "apply et map : ta fonction sur les données"
 },
 "pandas-22-groupby-transform": {
  "g": "À la fin de cette leçon, tu comprends agg face à transform, tu diffuse la moyenne de chaque groupe sur toutes ses lignes et tu calcules l'« écart à la moyenne du groupe ».",
  "t": "groupby + transform"
 },
 "pandas-23-melt-crosstab": {
  "g": "À la fin de cette leçon, tu fais passer une table large au format long avec melt, tu construis une table de fréquences à deux colonnes avec crosstab et tu sais à quoi sert chaque format.",
  "t": "melt et crosstab : long et large"
 },
 "pandas-24-concat": {
  "g": "À la fin de cette leçon, tu colles des tables l'une sous l'autre (axis=0) et côte à côte (axis=1), tu utilises ignore_index au bon moment et tu gères les colonnes dépareillées.",
  "t": "concat : coller des tables"
 },
 "pandas-25-datetime": {
  "g": "À la fin de cette leçon, tu convertis du texte de date avec to_datetime en datetime64, tu extrais mois et jour de la semaine via dt et tu calcules l'écart entre deux dates en jours.",
  "t": "Dates et heures dans pandas"
 },
 "pandas-26-timeseries": {
  "g": "À la fin de cette leçon, tu construis un calendrier avec date_range, tu agrèges du quotidien en hebdomadaire avec resample et tu prends une moyenne mobile avec rolling.",
  "t": "Séries temporelles : resample et rolling"
 },
 "pandas-27-window-rank": {
  "g": "À la fin de cette leçon, tu classes des membres avec rank, tu prends le max d'une fenêtre avec rolling et tu lis le pourcentage de variation avec pct_change.",
  "t": "Classements et fenêtres"
 },
 "pandas-28-pandas-plot": {
  "g": "À la fin de cette leçon, tu construis des graphiques en une ligne avec df.plot, tu connais les types populaires et tu comprends ce qui se passe derrière le rideau.",
  "t": "Graphiques en une ligne avec pandas"
 },
 "pandas-29-options": {
  "g": "À la fin de cette leçon, tu ajustes quelques réglages d'affichage : lignes/colonnes visibles, décimales et largeur de table — et tu sais qu'ils sont purement cosmétiques.",
  "t": "Options d'affichage de pandas"
 },
 "pandas-30-multiindex": {
  "g": "À la fin de cette leçon, tu construis un index à deux niveaux, tu atteins le niveau un avec loc et le niveau deux avec xs, et tu prédis la sortie de chaque niveau.",
  "t": "MultiIndex : indexation multi-niveaux"
 },
 "pandas-31-chaining-pipe": {
  "g": "À la fin de cette leçon, tu bâtis une ligne lisible avec assign/query/sort_values, tu insères ta propre fonction en pleine chaîne avec pipe et tu comprends pourquoi ce style réduit les bugs.",
  "t": "Enchaîner et pipe"
 },
 "pandas-32-performance": {
  "g": "À la fin de cette leçon, tu sais pourquoi une boucle for sur un DataFrame est lente, quand sortir .values/.to_numpy et trois règles de vitesse pandas.",
  "t": "Performance : vectorise, ne boucle pas"
 },
 "pandas-33-project-cleaning": {
  "g": "À la fin de ce projet, tu construis une chaîne de nettoyage complète : jeter les lignes vides, supprimer les doublons, convertir les types et réinitialiser l'index — en comptant les lignes à chaque étape.",
  "t": "Projet : nettoyer des données brutes"
 },
 "pandas-34-project-weather": {
  "g": "À la fin de ce projet, tu construis un bulletin météo hebdomadaire complet : un index de dates, la température moyenne, le max de la moyenne mobile, les jours chauds et le jour le plus chaud via argsort — toutes les compétences pandas ensemble.",
  "t": "Projet : bulletin météo"
 },
 "python-00-think": {
  "g": "À la fin de cette leçon, tu comprendras que programmer, c'est découper une grosse tâche en petites étapes ordonnées, et tu écriras puis exécuteras un algorithme simple en quatre étapes.",
  "t": "Penser comme un ordinateur"
 },
 "python-01-variables": {
  "g": "À la fin de cette leçon, tu pourras créer une variable, connaître son type avec la commande type et imprimer une phrase sympathique avec un f-string.",
  "t": "Variables et types de données"
 },
 "python-02-operators": {
  "g": "À la fin de cette leçon, tu utiliseras les quatre opérations de base, la division entière et le reste, les puissances et la comparaison de nombres en Python.",
  "t": "Opérateurs"
 },
 "python-03-conditionals": {
  "g": "À la fin de cette leçon, tu apprendras à ton programme à prendre des décisions comme toi, avec if, elif et else.",
  "t": "Conditions"
 },
 "python-04-loops": {
  "g": "À la fin de cette leçon, tu rassembleras le travail répétitif au même endroit avec for et range, et tu avanceras jusqu'à un objectif avec while.",
  "t": "Boucles : for et while"
 },
 "python-05-functions": {
  "g": "À la fin de cette leçon, tu construiras ta propre fonction avec def, tu lui donneras des entrées et tu récupéreras des réponses avec return.",
  "t": "Fonctions"
 },
 "python-06-lists": {
  "g": "À la fin de cette leçon, tu garderas plusieurs valeurs dans une liste, tu les choisiras par index, tu ajouteras des éléments, tu découperas des tranches et tu calculeras une moyenne.",
  "t": "Listes"
 },
 "python-07-dictionaries": {
  "g": "À la fin de cette leçon, tu stockeras et retrouveras des données par clé, tu ajouteras de nouveaux éléments et tu utiliseras get pour éviter les erreurs.",
  "t": "Dictionnaires"
 },
 "python-08-files": {
  "g": "À la fin de cette leçon, tu créeras un fichier texte, tu y écriras, puis tu reliras son contenu.",
  "t": "Travailler avec des fichiers"
 },
 "python-09-modules": {
  "g": "À la fin de cette leçon, tu ouvriras les boîtes à outils toutes prêtes math et random avec import, et tu utiliseras racines carrées, pi et un dé aléatoire.",
  "t": "Modules"
 },
 "python-10-project-calculator": {
  "g": "À la fin de cette leçon, tu rassembleras tout ce que tu as appris pour construire une fonction calc qui effectue les quatre opérations de base.",
  "t": "Projet : Calculatrice simple"
 },
 "python-11-while": {
  "g": "À la fin de cette leçon, tu peux répéter du travail avec while, poser une condition d'arrêt et repérer les boucles infinies avant qu'elles ne bloquent ton programme.",
  "t": "Boucles while : tant que…"
 },
 "python-12-for-range": {
  "g": "À la fin de cette leçon, tu peux parcourir une suite de nombres avec for et range, construire une table de multiplication et additionner de 1 à 100 en deux lignes.",
  "t": "Boucles for et range"
 },
 "python-13-strings": {
  "g": "À la fin de cette leçon, tu peux prendre des lettres d'une chaîne par leur index, mesurer sa longueur, la mettre en majuscules et construire des phrases avec des f-strings.",
  "t": "Chaînes : travailler le texte"
 },
 "python-14-print-input": {
  "g": "À la fin de cette leçon, tu peux embellir la sortie avec print, recevoir une saisie avec input et convertir du texte en nombres.",
  "t": "print et input : parler à ton programme"
 },
 "python-15-tuples-sets": {
  "g": "À la fin de cette leçon, tu peux construire et dépaqueter des tuples, savoir quand un tuple bat une liste et supprimer les doublons avec set.",
  "t": "Tuples et ensembles"
 },
 "python-16-project-game": {
  "g": "À la fin de cette leçon, tu construis un jeu complet de devinette de nombre qui utilise conditions, boucles, listes et conversions de types ensemble, et calcule le score du joueur.",
  "t": "Projet : jeu de devinette de nombre"
 }
}
