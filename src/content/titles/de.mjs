// v6 W-2: native lesson title + goal for locale de.
// Authored by hand (no machine translation), filled in batches of 5-10 lessons per commit.
// Shape: { [lessonId]: { t: <native title>, g: <native goal> } }
export const TITLES = {
 "mpl-01-what-is-matplotlib": {
  "g": "Am Ende dieser Lektion weißt du, was Matplotlib ist und was eine Bibliothek bedeutet, und zeichnest mit wenigen Codezeilen dein erstes Diagramm.",
  "t": "Matplotlib kennenlernen"
 },
 "mpl-02-line-chart": {
  "g": "Du machst aus einer Woche Temperaturen ein Liniendiagramm und verstehst tief, welche Rolle die horizontale und die vertikale Achse spielen.",
  "t": "Das einfache Liniendiagramm"
 },
 "mpl-03-labels-legend": {
  "g": "Du machst aus einem nackten Diagramm ein vollständiges, lesbares: Titel, Achsenbeschriftungen, Legende und Gitter.",
  "t": "Titel, Beschriftungen, Legende und Gitter"
 },
 "mpl-04-bar-chart": {
  "g": "Du zeichnest Balkendiagramme, um getrennte Dinge wie Monatsumsätze zu vergleichen, und verstehst, wo Balken Linien schlagen.",
  "t": "Das Balkendiagramm"
 },
 "mpl-05-scatter": {
  "g": "Du nutzt ein Streudiagramm, um die Beziehung zweier Größen zu finden, etwa Lernstunden und Noten.",
  "t": "Das Streudiagramm"
 },
 "mpl-06-histogram": {
  "g": "Du verstehst, wie sich ein Histogramm vom Balkendiagramm unterscheidet, und zeichnest die Verteilung der Klassennoten.",
  "t": "Das Histogramm"
 },
 "mpl-07-pie-chart": {
  "g": "Du zeigst mit einem Kreisdiagramm den Anteil jedes Teils am Ganzen, etwa die Aufteilung der 24 Stunden eines Tages.",
  "t": "Das Kreisdiagramm"
 },
 "mpl-08-subplots": {
  "g": "Du ordnest mit subplots mehrere Diagramme auf einer Seite an und befehligst jede Zelle einzeln über ax.",
  "t": "Mehrere Diagramme mit subplots"
 },
 "mpl-09-styles-colormap": {
  "g": "Du machst deine Diagramme mit Stilen und Farben professionell und lernst, wie eine Colormap Zahlen in Farben übersetzt.",
  "t": "Stile, Farben und Colormaps"
 },
 "mpl-10-project-dashboard": {
  "g": "Du bündelst alles aus diesem Kurs in einem echten Projekt: ein Dashboard mit vier Diagrammen auf einer Seite.",
  "t": "Projekt: ein 2x2-Dashboard mit subplots"
 },
 "mpl-11-3d-plots": {
  "g": "Mit dem Modul mpl_toolkits.mplot3d fügst du die dritte Achse hinzu und pflanzt deine Punkte in den 3D-Raum.",
  "t": "3D-Plots mit mpl_toolkits.mplot3d"
 },
 "mpl-12-animation": {
  "g": "Du verstehst, wie eine Animation aufgebaut ist, und erstellst mit FuncAnimation eine echte und gibst ihre Bildanzahl aus.",
  "t": "Animation mit FuncAnimation"
 },
 "mpl-13-box-violin": {
  "g": "Am Ende dieser Lektion siehst du Quartile und Ausreißer mit boxplot, berechnest Quartile mit percentile und zeigst die Form einer Verteilung mit violinplot.",
  "t": "Box- und Violin-Plots"
 },
 "mpl-14-errorbar": {
  "g": "Am Ende dieser Lektion zeichnest du Unsicherheit mit errorbar, berechnest obere/untere Grenzen mit NumPy und verstehst, warum ein Diagramm ohne Fehler manchmal lügt.",
  "t": "Fehlerbalken: Sei ehrlich"
 },
 "mpl-15-imshow-contour": {
  "g": "Am Ende dieser Lektion betrachtest du ein 2-D-Array mit imshow als Bild, zeichnest Niveaulinien mit contour und verstehst, was ein Pixel ist.",
  "t": "Bilder und Höhenlinien"
 },
 "mpl-16-grid-spines": {
  "g": "Am Ende dieser Lektion ergänzt du Hilfslinien mit grid, schaltest überflüssige Spines ab und setzt die Achsen mit set_xlim.",
  "t": "Gitter und Spines"
 },
 "mpl-17-annotate": {
  "g": "Am Ende dieser Lektion markierst du den Schlüsselpunkt eines Diagramms mit annotate und einem Pfeil und platzierst einfachen Text mit ax.text.",
  "t": "Anmerkungen und Pfeile"
 },
 "mpl-18-savefig": {
  "g": "Am Ende dieser Lektion speicherst du ein Diagramm mit savefig als PNG und SVG, stellst das dpi ein und kennst bbox_inches='tight' zum Abschneiden von Weißraum.",
  "t": "Diagramme in Dateien speichern"
 },
 "mpl-19-twinx": {
  "g": "Am Ende dieser Lektion baust du mit twinx eine zweite Achse, vergleichst zwei verschiedene Einheiten in einem Diagramm und gibst jeder Linie ihre eigene Farbe.",
  "t": "Zwei y-Achsen mit twinx"
 },
 "mpl-20-project-scientific-figure": {
  "g": "Am Ende dieses Projekts baust du eine wissenschaftliche Abbildung mit drei Panels: Linie, Balken und Streuung mit subplots, ein gemeinsamer Titel via suptitle, Feinschliff der Abstände und ein finales dpi-Speichern — bereit zum Schicken an Professor oder Team.",
  "t": "Projekt: Wissenschaftliche Multi-Panel-Abbildung"
 },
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
 "numpy-14-vectorization": {
  "g": "Ersetze eine for-Schleife durch Operationen auf dem ganzen Array und spüre den Geschwindigkeitsunterschied.",
  "t": "Vektorisierung und Optimierung"
 },
 "numpy-15-project-monte-carlo": {
  "g": "Schätze die Zahl pi, indem du zufällig Tausende Pfeile auf ein Quadrat wirfst.",
  "t": "Projekt: Pi mit Monte Carlo schätzen"
 },
 "numpy-16-dtype": {
  "g": "Am Ende dieser Lektion verstehst du, dass jedes Array einen einheitlichen dtype hat, wählst ihn beim Erzeugen, änderst ihn mit astype und berechnest, wie viele Bytes ein Array frisst.",
  "t": "dtype: Datentypen und Speicher"
 },
 "numpy-17-where": {
  "g": "Am Ende dieser Lektion beherrschst du alle drei Seiten von np.where: ein neues Array aus zwei Zweigen bauen, die Indizes finden, an denen eine Bedingung gilt, und das größte Element orten.",
  "t": "np.where: Bedingte Auswahl"
 },
 "numpy-18-fancy-indexing": {
  "g": "Am Ende dieser Lektion greifst du mit einer Indexliste mehrere ausgewählte Elemente auf einmal, ordnest sie um und zielst in 2-D-Arrays gleichzeitig auf Zeilen und Spalten.",
  "t": "Fancy-Indexierung"
 },
 "numpy-19-transpose": {
  "g": "Am Ende dieser Lektion tauschst du mit .T Zeilen und Spalten, sagst die Form des Ergebnisses voraus und machst aus einem 1-D-Vektor eine echte Spalte.",
  "t": "Transponieren und Spalten bilden"
 },
 "numpy-20-concat-stack": {
  "g": "Am Ende dieser Lektion klebst du Arrays mit concatenate entlang jeder Achse zusammen, kennst den Unterschied zwischen vstack und hstack und erkennst die Formkompatibilitätsregel.",
  "t": "Arrays verketten und stapeln"
 },
 "numpy-21-axis": {
  "g": "Am Ende dieser Lektion behältst du axis=0 gegen axis=1 in einem Satz und wählst für jede Frage die richtige Richtung (pro Spalte? pro Zeile?).",
  "t": "axis: Die Richtung einer Berechnung"
 },
 "numpy-22-compare-logic": {
  "g": "Am Ende dieser Lektion machst du aus slotweisen Vergleichen bool-Arrays, fasst mit all/any zusammen und baust kombinierte Bedingungen mit & und |.",
  "t": "Vektorisierter Vergleich und Logik"
 },
 "numpy-23-sort-search": {
  "g": "Am Ende dieser Lektion sortierst du Arrays mit np.sort und np.argsort (du bekommst die Index-Reihenfolge) und findest mit np.searchsorted, wohin eine Zahl in ein sortiertes Array einsortiert würde.",
  "t": "Sortieren und Suchen"
 },
 "numpy-24-unique-sets": {
  "g": "Am Ende dieser Lektion extrahierst du einzigartige Elemente MIT ihren Zählern und bildest Vereinigung/Schnitt/Differenz zweier Zahlenmengen mit den 1d-Funktionen.",
  "t": "unique und Mengenoperationen"
 },
 "numpy-25-random": {
  "g": "Am Ende dieser Lektion würfelst du mit default_rng, ziehst Dezimalzahlen und verstehst, warum ein Seed Ergebnisse reproduzierbar macht — der Schlüssel zu wissenschaftlichen Tests und Simulationen.",
  "t": "Zufallszahlen mit Seed"
 },
 "numpy-26-save-load": {
  "g": "Am Ende dieser Lktion legst du ein Array mit np.save als binäre npy-Datei ab, holst es mit np.load zurück und tauschst Daten mit np.savetxt/np.loadtxt mit der Außenwelt.",
  "t": "Arrays speichern und laden"
 },
 "numpy-27-linalg": {
  "g": "Am Ende dieser Lektion löst du ein 2x2-Gleichungssystem mit np.linalg.solve, bekommst die Länge eines Vektors mit norm und verstehst den unbekannten Vektor in der Matrixgleichung Ax=b.",
  "t": "Lineare Algebra: Gleichungssysteme lösen"
 },
 "numpy-28-einsum": {
  "g": "Am Ende dieser Lektion kennst du drei häufig genutzte einsum-Muster: Matrixmultiplikation, Matrix-mal-Vektor und Spur; und verstehst die Logik «wiederholter Index bedeutet Summe».",
  "t": "einsum: Eine kompakte Sprache für Berechnungen"
 },
 "numpy-29-project-grades": {
  "g": "Am Ende dieses Projekts verarbeitest du das Zeugnis von zwei Schülern komplett: der Mittelwert jeder Person, das Maximum jedes Fachs, die Gesamtnote und eine faire Kurvung mit axis und keepdims — alles in wenigen Zeilen ohne eine einzige Schleife.",
  "t": "Projekt: Zeugnisse mit NumPy"
 },
 "pandas-01-what-is-pandas": {
  "g": "Lerne die Pandas-Bibliothek kennen und verstehe, warum wir sie für tabellarische Daten nutzen.",
  "t": "Was ist Pandas?"
 },
 "pandas-02-series": {
  "g": "Baue aus einer Liste eine Series und erkenne ihre Teile: Index, Name und dtype.",
  "t": "Series: eine Datenspalte in Pandas"
 },
 "pandas-03-dataframe": {
  "g": "Baue aus einem Dictionary einen DataFrame und prüfe seine Größe mit shape und len.",
  "t": "DataFrame: eine vollständige Datentabelle"
 },
 "pandas-04-read-csv": {
  "g": "Verstehe das CSV-Format und mache aus Daten mit read_csv und StringIO einen DataFrame.",
  "t": "Daten aus einer CSV lesen"
 },
 "pandas-05-select-columns": {
  "g": "Wähle eine Spalte als Series und mehrere Spalten als einen kleineren DataFrame.",
  "t": "Spalten auswählen"
 },
 "pandas-06-loc-iloc": {
  "g": "Verstehe den Unterschied zwischen Index-Label und Positionsnummer und nimm mit loc und iloc jede beliebige Zeile oder Zelle.",
  "t": "Zeilen mit loc und iloc auswählen"
 },
 "pandas-07-filter-rows": {
  "g": "Wähle die Zeilen, die eine Bedingung erfüllen, und verbinde zwei Bedingungen mit &.",
  "t": "Zeilen nach einer Bedingung filtern"
 },
 "pandas-08-sorting": {
  "g": "Sortiere eine Tabelle nach einer Spalte in beide Richtungen und baue danach den Index neu auf.",
  "t": "Sortieren mit sort_values"
 },
 "pandas-09-groupby": {
  "g": "Gruppiere Zeilen nach einer Spalte und berechne für jede Gruppe eine Summe oder einen Mittelwert.",
  "t": "Gruppieren mit groupby"
 },
 "pandas-10-aggregation": {
  "g": "Verstehe Aggregation und hole mit fertigen Funktionen und agg mehrere Zusammenfassungen auf einmal.",
  "t": "Aggregationsfunktionen: sum, mean, count und agg"
 },
 "pandas-11-missing-data": {
  "g": "Finde die leeren Zellen und entscheide: mit fillna füllen oder mit dropna Zeilen wegwerfen.",
  "t": "Fehlende Werte: isna, fillna und dropna"
 },
 "pandas-12-project-sales": {
  "g": "Wende jede Fähigkeit des Kurses auf eine realistische Verkaufstabelle an und baue einen Drei-Zeilen-Bericht.",
  "t": "Projekt: Verkaufsdaten analysieren"
 },
 "pandas-13-merge-join": {
  "g": "Nähe zwei Tabellen über eine gemeinsame Spalte mit merge zusammen und stapel mehrere Tabellen mit concat.",
  "t": "Tabellen mit merge und concat kombinieren"
 },
 "pandas-14-pivot-table": {
  "g": "Verwandle lange Daten in eine kompakte Zeilen-gegen-Spalten-Zusammenfassung und behandle leere Zellen mit fill_value.",
  "t": "Pivot-Tabellen mit pivot_table"
 },
 "pandas-15-project-real-data": {
  "g": "Baue einen deterministischen 20-Zeilen-Datensatz und ziehe mit groupby und pivot_table echte Zusammenfassungen daraus.",
  "t": "Projekt: einen simulierten Datensatz analysieren"
 },
 "pandas-16-excel": {
  "g": "Am Ende dieser Lektion schreibst du eine Tabelle in eine xlsx-Datei und liest sie zurück, wählst den Blattnamen und weißt, wann Excel das richtige Austauschformat ist.",
  "t": "Excel lesen und schreiben"
 },
 "pandas-17-json-sql": {
  "g": "Am Ende dieser Lektion gehst du zu/von JSON, baust mit sqlite3 eine echte Datenbank und siehst, wie das Ergebnis einer SQL-Abfrage direkt in einem DataFrame landet.",
  "t": "JSON und SQL: zwei weitere Tore"
 },
 "pandas-18-index-reset": {
  "g": "Am Ende dieser Lektion machst du eine Spalte zum Index, holst einen Wert per Label mit loc und bringst mit reset_index alles auf einfache Nummern zurück.",
  "t": "Der Index: set_index und reset_index"
 },
 "pandas-19-dupes-dtypes": {
  "g": "Am Ende dieser Lektion findest und entfernst du doppelte Zeilen, prüfst die dtypes der Spalten und wandelst Typen um, um Daten vorzubereiten.",
  "t": "Duplikate und dtypes"
 },
 "pandas-20-strings": {
  "g": "Am Ende dieser Lektion bearbeitest du eine ganze Textspalte mit dem .str-Zugriff: Großbuchstaben, Länge, Slicing, Ersetzen und Suchen — ohne eine einzige Schleife.",
  "t": "str: Der Text-Werkzeugkasten"
 },
 "pandas-21-apply-map": {
  "g": "Am Ende dieser Lektion startest du deine eigene Funktion mit map auf einer Spalte, mit apply auf Zeilen, und baust mit assign sicher neue Spalten.",
  "t": "apply und map: deine Funktion auf Daten"
 },
 "pandas-22-groupby-transform": {
  "g": "Am Ende dieser Lektion verstehst du agg gegen transform, sendest den Mittelwert jeder Gruppe an alle ihre Zeilen und berechnest die «Abweichung vom Gruppenmittel».",
  "t": "groupby + transform"
 },
 "pandas-23-melt-crosstab": {
  "g": "Am Ende dieser Lektion bringst du eine breite Tabelle mit melt ins lange Format, baust mit crosstab eine Zweispalten-Frequenztabelle und weißt, wofür jedes Format gut ist.",
  "t": "melt und crosstab: lang und breit"
 },
 "pandas-24-concat": {
  "g": "Am Ende dieser Lektion klebst du Tabellen untereinander (axis=0) und nebeneinander (axis=1), setzt ignore_index im richtigen Moment ein und handhabst ungleiche Spalten.",
  "t": "concat: Tabellen zusammenkleben"
 },
 "pandas-25-datetime": {
  "g": "Am Ende dieser Lektion wandelst du Datumstext mit to_datetime in datetime64 um, holst Monat und Wochentag über dt und berechnest den Abstand zweier Daten in Tagen.",
  "t": "Datum und Zeit in pandas"
 },
 "pandas-26-timeseries": {
  "g": "Am Ende dieser Lektion baust du mit date_range einen Kalender, aggregierst Tagesdaten mit resample zu Wochen und bildest mit rolling einen gleitenden Durchschnitt.",
  "t": "Zeitreihen: resample und rolling"
 },
 "pandas-27-window-rank": {
  "g": "Am Ende dieser Lektion ordnest du Elemente mit rank ein, nimmst das Fenstermaximum mit rolling und liest die Prozentänderung mit pct_change.",
  "t": "Ränge und Fenster"
 },
 "pandas-28-pandas-plot": {
  "g": "Am Ende dieser Lektion baust du mit df.plot Charts in einer Zeile, kennst die beliebten Arten und verstehst, was hinter den Kulissen passiert.",
  "t": "Ein-Zeilen-Charts mit pandas"
 },
 "pandas-29-options": {
  "g": "Am Ende dieser Lektion stellst du ein paar Anzeigeoptionen ein: sichtbare Zeilen/Spalten, Nachkommastellen und Tabellenbreite — und weißt, dass sie rein kosmetisch sind.",
  "t": "pandas-Anzeigeoptionen"
 },
 "pandas-30-multiindex": {
  "g": "Am Ende dieser Lektion baust du einen zweistufigen Index, erreichst Stufe eins mit loc und Stufe zwei mit xs und sagst die Ausgabe jeder Stufe voraus.",
  "t": "MultiIndex: mehrstufige Indexierung"
 },
 "pandas-31-chaining-pipe": {
  "g": "Am Ende dieser Lektion baust du aus assign/query/sort_values eine lesbare Einzeiler-Kette, fügst mit pipe mitten in der Kette eine eigene Funktion ein und verstehst, warum dieser Stil Bugs vermindert.",
  "t": "Ketten und pipe"
 },
 "pandas-32-performance": {
  "g": "Am Ende dieser Lektion weißt du, warum eine for-Schleife über einen DataFrame langsam ist, wann .values/.to_numpy dran ist, und drei pandas-Geschwindigkeitsregeln.",
  "t": "Performance: Vektorisiere, kein Loop"
 },
 "pandas-33-project-cleaning": {
  "g": "Am Ende dieses Projekts baust du eine komplette Bereinigungspipeline: leere Zeilen weg, Duplikate weg, Typen umwandeln und Index zurücksetzen — an jedem Schritt die Zeilenzahl messen.",
  "t": "Projekt: Rohdaten bereinigen"
 },
 "pandas-34-project-weather": {
  "g": "Am Ende dieses Projekts baust du einen vollständigen Wochen-Wetterbericht: ein Datums-Index, die Durchschnittstemperatur, das Maximum des gleitenden Durchschnitts, heiße Tage und den heißesten Tag via argsort — alle pandas-Kenntnisse zusammen.",
  "t": "Projekt: Wetterbericht"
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
