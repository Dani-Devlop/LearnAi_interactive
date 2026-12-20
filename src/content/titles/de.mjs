// v6 W-2: native lesson title + goal for locale de.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "numpy-01-what-is-numpy": {
  "g": "Verstehe, was NumPy ist und warum seine Arrays Zahlen viel schneller verarbeiten als Python-Listen.",
  "t": "Was ist NumPy?"
 },
 "numpy-02-create-array": {
  "g": "Lerne, eine einfache Python-Liste in ein NumPy-Array zu verwandeln und seinen Typ zu prüfen.",
  "t": "Ein Array mit np.array erzeugen"
 },
 "numpy-03-2d-arrays": {
  "g": "Baue ein 2-D-Array und lies seine shape und dtype.",
  "t": "Zweidimensionale Arrays und Matrizen"
 },
 "numpy-04-indexing-slicing": {
  "g": "Erreiche einzelne Elemente per Indexierung und hole mit Slicing ein zusammenhängendes Stück des Arrays.",
  "t": "Indexierung und Slicing"
 },
 "numpy-05-math-operations": {
  "g": "Führe Addition, Multiplikation und Potenz auf einem ganzen Array aus und begreife, wie sich Python-Listen unterscheiden.",
  "t": "Elementweise Mathematik"
 },
 "numpy-06-reshape": {
  "g": "Verwandle mit reshape ein 1-D-Array in eine Matrix und lerne die goldene Regel der Dimensionen.",
  "t": "Form ändern mit reshape"
 },
 "numpy-07-special-arrays": {
  "g": "Nutze vier fertige Array-Fabriken, um Arrays ohne getippte Liste zu bauen.",
  "t": "Spezielle Arrays: zeros, ones, arange, linspace"
 },
 "numpy-08-copy-view": {
  "g": "Verstehe, warum das Bearbeiten eines Slices das Originalarray verändern kann und wie copy das verhindert.",
  "t": "Kopie gegen Ansicht"
 },
 "numpy-09-broadcasting": {
  "g": "Führe mit Broadcasting Operationen zwischen Arrays unterschiedlicher Formen aus.",
  "t": "Broadcasting: Operationen zwischen verschiedenen Formen"
 },
 "numpy-10-boolean-masks": {
  "g": "Baue mit einer Bedingung wie a > 5 eine Maske und filtere nur die Elemente heraus, die du willst.",
  "t": "Filtern mit booleschen Masken"
 },
 "numpy-11-statistics": {
  "g": "Berechne Mittelwert, Minimum, Maximum, Standardabweichung und argmax auf einem Array.",
  "t": "Statistikfunktionen in NumPy"
 },
 "numpy-12-ufuncs": {
  "g": "Verstehe, was eine ufunc ist und warum Funktionen wie np.sqrt und np.floor Python-Schleifen schlagen.",
  "t": "Universelle Funktionen (ufuncs)"
 },
 "numpy-13-structured-arrays": {
  "g": "Baue mit einem eigenen dtype ein Array, dessen Elemente Datensätze mit mehreren Feldern sind.",
  "t": "Strukturierte Arrays"
 },
 "python-00-think": {
  "g": "Am Ende dieser Lektion verstehst du, dass Programmieren bedeutet, eine große Aufgabe in kleine, geordnete Schritte zu zerlegen, und du schreibst und führst einen einfachen Vier-Schritte-Algorithmus aus.",
  "t": "Denke wie ein Computer"
 },
 "python-01-variables": {
  "g": "Am Ende dieser Lektion kannst du eine Variable anlegen, ihren Typ mit dem Befehl type herausfinden und mit einem f-string einen freundlichen Satz ausgeben.",
  "t": "Variablen und Datentypen"
 },
 "python-02-operators": {
  "g": "Am Ende dieser Lektion benutzt du die vier Grundrechenarten, Ganzzahldivision und Rest, Potenzen und den Vergleich von Zahlen in Python.",
  "t": "Operatoren"
 },
 "python-03-conditionals": {
  "g": "Am Ende dieser Lektion bringst du deinem Programm mit if, elif und else bei, selbst Entscheidungen zu treffen — genau wie du.",
  "t": "Bedingungen"
 },
 "python-04-loops": {
  "g": "Am Ende dieser Lektion bündelst du wiederholende Arbeit mit for und range an einem Ort und steuerst mit while auf ein Ziel zu.",
  "t": "Schleifen: for und while"
 },
 "python-05-functions": {
  "g": "Am Ende dieser Lektion baust du deine eigene Funktion mit def, gibst ihr Eingaben und bekommst Antworten mit return zurück.",
  "t": "Funktionen"
 },
 "python-06-lists": {
  "g": "Am Ende dieser Lektion verwahrst du mehrere Werte in einer Liste, wählst sie per Index aus, ergänzt Elemente, schneidest Slices zu und berechnest einen Durchschnitt.",
  "t": "Listen"
 },
 "python-07-dictionaries": {
  "g": "Am Ende dieser Lektion speicherst du Daten unter Schlüsseln und rufst sie ab, ergänzt neue Einträge und nutzt get, um Fehler zu vermeiden.",
  "t": "Dictionaries"
 },
 "python-08-files": {
  "g": "Am Ende dieser Lektion legst du eine Textdatei an, schreibst hinein und liest den Inhalt danach wieder zurück.",
  "t": "Mit Dateien arbeiten"
 },
 "python-09-modules": {
  "g": "Am Ende dieser Lektion öffnest du die fertigen Werkzeugkästen math und random mit import und nutzt Quadratwurzeln, Pi und einen Zufallswürfel.",
  "t": "Module"
 },
 "python-10-project-calculator": {
  "g": "Am Ende dieser Lektion setzt du alles zusammen und baust eine calc-Funktion, die die vier Grundrechenarten ausführt.",
  "t": "Projekt: Einfacher Taschenrechner"
 },
 "python-11-while": {
  "g": "Am Ende dieser Lektion kannst du Arbeit mit while wiederholen, eine Abbruchbedingung setzen und Endlosschleifen erkennen, bevor sie dein Programm einfrieren.",
  "t": "while-Schleifen: solange…"
 },
 "python-12-for-range": {
  "g": "Am Ende dieser Lektion kannst du mit for und range eine Zahlenreihe durchlaufen, ein Einmaleins bauen und 1 bis 100 in zwei Zeilen aufsummieren.",
  "t": "for-Schleifen und range"
 },
 "python-13-strings": {
  "g": "Am Ende dieser Lektion kannst du Buchstaben eines Strings per Index wählen, seine Länge messen, ihn in Großbuchstaben umwandeln und mit f-strings Sätze bauen.",
  "t": "Strings: Mit Text arbeiten"
 },
 "python-14-print-input": {
  "g": "Am Ende dieser Lektion kannst du Ausgaben mit print verschönern, Eingaben mit input entgegennehmen und Text in Zahlen umwandeln.",
  "t": "print und input: Mit deinem Programm sprechen"
 },
 "python-15-tuples-sets": {
  "g": "Am Ende dieser Lektion kannst du Tupel bauen und entpacken, weißt, wann ein Tupel eine Liste schlägt, und entfernst Dubletten mit set.",
  "t": "Tupel und Mengen"
 },
 "python-16-project-game": {
  "g": "Am Ende dieser Lektion baust du ein vollständiges Zahlenratespiel, das Bedingungen, Schleifen, Listen und Typumwandlung zusammen einsetzt, und berechnest den Punktestand des Spielers.",
  "t": "Projekt: Zahlenratespiel"
 }
}
