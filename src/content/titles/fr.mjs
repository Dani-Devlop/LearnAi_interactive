// v6 W-2: native lesson title + goal for locale fr.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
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
