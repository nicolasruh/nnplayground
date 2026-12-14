# NNPlayground: Projektkontext

Stand: 14. Dezember 2026. Diese Datei beschreibt die wesentlichen Eckpunkte
der App und der Online-Arbeitsblätter. Massgeblich sind der aktuelle Quellcode
und die Detailanleitung in [worksheets/README.md](worksheets/README.md).

## 1. Zweck und didaktischer Ansatz

NNPlayground macht neuronale Netze durch eigenes Experimentieren verständlich:
Architektur und Daten untersuchen, Vorhersagen beobachten, trainieren und
Trainingserfolg von Generalisierung unterscheiden.

Das Projekt besteht aus zwei zusammengehörenden, statisch auslieferbaren Teilen:

- **App:** interaktive Visualisierung und Training neuronaler Netze im Browser.
- **Arbeitsblätter:** eigenständige Lernseiten mit Aufgaben, Antworten,
  Screenshots, Musterlösungen und Selbsteinschätzung.

Es gibt keinen eigenen Anwendungsserver und für die Arbeitsblätter keinen Login.
Die App verwendet überwiegend englische Oberflächenbegriffe; die Arbeitsblätter
sind deutsch und greifen diese Begriffe gezielt auf. Der Infotext der App ist
auf Deutsch und Englisch verfügbar.

## 2. Technik und zentrale Dateien der App

Die App verwendet TypeScript, direktes DOM-Handling, HTML, CSS und Canvas.
Webpack mit ts-loader erzeugt das Browser-Bundle; es gibt kein React-/Vue-Framework.

| Bereich | Einstieg |
| --- | --- |
| Oberfläche und Einbindung | [index.html](index.html), [main.css](main.css) |
| Anwendungszustand, UI-Ereignisse und Projektverwaltung | [src/index.ts](src/index.ts) |
| Netzwerkvisualisierung | [src/Visualizer.ts](src/Visualizer.ts) |
| Netzwerkkern, Neuronen, Verbindungen und Sample-Auswahl | [src/neuralNetwork/](src/neuralNetwork/) |
| Tabellen, Berechnungen und Rendering-Helfer | [src/ui/](src/ui/) |
| Controller für Inspect- und Testing-Overlays | [src/features/](src/features/) |
| Mitgelieferte Projekte | [Projekts/](Projekts/) |

Ein grosser Teil der App-Integration liegt weiterhin in src/index.ts.
Bei Erweiterungen vorhandene Helfer und Controller nutzen, statt Berechnungen
oder Rendering-Logik zusätzlich zu duplizieren.

Bootstrap, MathJax und Plotly werden in index.html extern eingebunden;
auch ein Analytics-Skript ist vorhanden. Statisches Hosting bedeutet daher
nicht automatisch vollständige Offline-Verfügbarkeit oder externe Request-Freiheit.

## 3. Funktionen und fachliche Konventionen

- Veränderbare Netzwerkarchitektur mit Input-, Hidden- und Output-Schichten.
- Vollständig verbundene Feedforward-Netze mit Bias-Knoten und Sigmoid-Aktivierung.
- Forward Propagation sowie Training durch Backpropagation mit Learning Rate
  und Momentum; Einzel-Sample-Training und Training über Epochen.
- Eine Epoche verarbeitet die als Training markierten Samples in zufälliger
  Reihenfolge. Test-Samples werden nicht zum Training verwendet.
- Datenbearbeitung über Tabellen und visuelle Pixel-Eingabe; eigene Samples
  und manuelle Live-Eingaben.
- Testing für Trainings- oder Testdaten mit Output, Target, Fehler und
  zusammengefasster Performance.
- Inspect-Ansichten für Aktivierungen, PCA in 2D/3D und Nachbarschaftsanalysen.
- Trainingsgraph sowie Kopieren von Ergebnisansichten als Screenshot.
- Interaktives Sigmoid-Schaubild bei der Netzwerkvisualisierung: gewichtete
  Summe auswählen und resultierenden output ablesen. AB 2 bietet das Schaubild
  zusätzlich direkt im Arbeitsblatt als Overlay an.
- Laden und Speichern von Projekten über JSON.
- Projekte, Gewichte und Daten als JSON-Datei laden bzw. speichern oder
  kopieren. Für Daten können einzelne Samples zum Teilen ausgewählt werden.
- Vollständige kleine Projekte lassen sich über einen Link teilen; bei grossen
  Projekten ist stattdessen der JSON-Dateiexport zu verwenden.
- «combine data» führt mehrere Daten- oder Projektdateien mit den aktuellen
  Daten in einer Vorschau zusammen. Dimensionen, Werte und Target-Labels
  werden geprüft; Duplikate werden standardmässig ausgeschlossen und können
  bei gleicher Train/Test-Zuordnung eingeschlossen werden. Train/Test-Konflikte
  werden gemeldet und nicht erneut übernommen. Widersprüchliche Targets können bei gleicher
  Train/Test-Zuordnung ausdrücklich eingeschlossen werden. Erst «set data»
  übernimmt die Vorschau; Architektur und Gewichte bleiben erhalten.

Wichtige Begriffsdefinitionen müssen in App, Infotext, Screenshots und Aufgaben
konsistent bleiben:

- `error = output - target`: gerichtete Abweichung eines Output-Neurons.
- `loss = 0.5 * sum(error_i ** 2)`: Fehlerwert eines Samples.
- `cost`: durchschnittlicher Loss über die jeweils betrachteten Samples.
- Ohne Training-Samples ist der Training-Cost nicht verfügbar, nicht null.
- Gute Ergebnisse auf Trainingsdaten belegen noch keine gute Generalisierung.
- Durch Zufallsgewichte und zufällige Sample-Reihenfolge variieren Resultate.
  Musterlösungen mit konkreten Trainingsergebnissen sind deshalb Beispiele,
  keine universell erwarteten Zahlenwerte.

## 4. Projektformat und Beispielprojekte

Das JSON-Projektformat enthält:

- `projectType`: optionaler Projekttyp.
- `architecture`: `inputSize`, `hiddenSizes`, `outputSize`.
- `learning`: `rate`, `momentum`, `epochs`.
- `data.samples`: Samples als `[inputWerte, targetWerte, [trainSample]]`.
- `data.targetLabels`: optionale Beschriftungen der Targets.
- `weights`: dreidimensionales Array je Schichtübergang, Zielneuron und
  eingehendem Gewicht; inklusive Gewicht der Verbindung vom Bias-Knoten.

Beispiele sind basic, perceptron, XOR, kleine Pixelraster, Smileys, MNIST-mini
und QuickDraw mit fünf Kategorien. Sie werden aus Projekts/ eingebunden.

Das Smileys-Projekt ist die Grundlage des ersten Arbeitsblatts:
40 x 40 Pixel ergeben 1600 Inputs, dazu kommen 11 Hidden-Neuronen und ein Output.
Die Targets stehen für glücklich (1), nicht glücklich (0) oder neutral (0.5).
Das mitgelieferte Projekt enthält bereits trainierte Gewichte.

## 5. Arbeitsblätter: Quellen und Generierung

Das erste Blatt heisst **«Erkennt ein Netz ein Lächeln?»**. Es führt durch
Oberfläche, Daten, Netzwerkverarbeitung, Training, Performance und Generalisierung.
Die Blätter richten sich an die 11./12. Klasse; ihre Kernteile sollen auch für
eher langsam arbeitende Lernende in etwa 90 Minuten bearbeitbar sein, mit
zusätzlichen optionalen Vertiefungen. Die Zeitplanung ist noch zu erproben.

Dieser Projektkontext hält die gemeinsamen Grundlagen von App und Arbeitsblättern
fest. Die didaktische Reihenplanung und die Detailentwürfe einzelner Blätter
liegen unter worksheets/:

- [worksheets/arbeitsplanung.md](worksheets/arbeitsplanung.md): Überblick über
  die Reihe, Leitfragen und offene übergreifende Entscheidungen.
- [worksheets/ab_perceptron/AB2_perceptron.md](worksheets/ab_perceptron/AB2_perceptron.md):
  Inhaltsfassung des zweiten Blatts zu Gewichten, Bias-Knoten und Aktivierung,
  zu XOR und Hidden Layers sowie optionalen Vertiefungen;
  die technische Quelle der Online-Version liegt in
  [worksheets/ab_perceptron/content.mjs](worksheets/ab_perceptron/content.mjs).
- [worksheets/ab_training/AB3_training.md](worksheets/ab_training/AB3_training.md):
  eigenständiges Blatt zu Training, Gradient Descent und verschiedenen
  Trainingsverläufen sowie Sichern und Wiederherstellen von Gewichten; technische Quelle in
  [worksheets/ab_training/content.mjs](worksheets/ab_training/content.mjs).
- [worksheets/ab_smileys/AB1_smileys.md](worksheets/ab_smileys/AB1_smileys.md):
  Inhaltsfassung des ersten Blatts einschliesslich Musterlösungen.
- [worksheets/ab_smileys/AB1_NNPlayground_Smileys_v9_L.docx](worksheets/ab_smileys/AB1_NNPlayground_Smileys_v9_L.docx):
  frühere Word-Vorlage für das erste Blatt.

Für neue Blätter wird der Markdown-Entwurf als Inhaltsfassung gepflegt;
content.mjs ist die technische Quelle des Online-Blatts. Nach der Umsetzung
werden inhaltliche Änderungen in beiden Fassungen abgestimmt. Das generierte
HTML wird nicht von Hand bearbeitet. Langfristig können DOCX-Fassungen aus den
Online-Arbeitsblättern unter Einbezug der Formatvorlagen der Smiley-Vorlage
erzeugt werden; das ist derzeit ein Vorhaben, keine bestehende Funktion.

| Datei/Ordner | Aufgabe |
| --- | --- |
| [worksheets/ab_smileys/content.mjs](worksheets/ab_smileys/content.mjs) | Inhalt und Struktur des Smileys-Arbeitsblatts |
| [worksheets/ab_smileys/img/](worksheets/ab_smileys/img/) | Abbildungen und Musterlösungs-Screenshots |
| [worksheets/shared/worksheet.js](worksheets/shared/worksheet.js) | Speicherung, Prüfungen, Bewertung, Screenshots, Navigation und Export |
| [worksheets/shared/worksheet.css](worksheets/shared/worksheet.css) | Gemeinsames responsives Layout |
| [worksheets/shared/glossary.json](worksheets/shared/glossary.json) | Fachbegriffe und Verweise zum Infotext |
| [scripts/build-worksheets.mjs](scripts/build-worksheets.mjs) | Generator für alle Arbeitsblatt-Ordner mit content.mjs |

**Generierte worksheets/<name>/index.html nicht von Hand bearbeiten.**
Inhalte werden in content.mjs geändert, gemeinsame Darstellung und Verhalten
in den shared-Dateien. Danach das Arbeitsblatt neu bauen.

Ein neues Blatt erhält einen eigenen Ordner mit content.mjs und ggf. img/.
Aufgaben- und Abbildungsnummern erzeugt der Generator automatisch.
Arbeitsblatt-, Aufgaben-, Fragen- und Screenshot-IDs sind stabile Schlüssel;
nach einem produktiven Einsatz dürfen sie nicht unbedacht umbenannt werden.

## 6. Aufgaben, Glossar und Bewertung

Inhalte bestehen aus `intro`, `chapters`, Blöcken, Aufgaben und Teilfragen.
Felder unterstützen einzeilige Antworten, Freitext, Ergebnistabellen und Bilder.

- `[[term]]` verknüpft einen Begriff mit dem Glossar; `[[term|Text]]` ändert
  den Anzeigetext und `[[!term]]` erzwingt die Verknüpfung.
- `{{ref:task-id}}` und `{{fig:figure-id}}` erzeugen nummerierte Verweise.
- `[Text](app:#anker)` verlinkt auf die passende Stelle in der App.
- Glossar-Popover enthalten eine Kurzdefinition und einen Auszug aus dem
  deutschen Infotext.
- Musterlösungen werden erst nach einer eigenen Eingabe freigeschaltet.
  Beispielresultate sind entsprechend gekennzeichnet.
- «Prüfen» unterstützt Zahlenantworten und Tabellen, einschliesslich
  Konsistenzprüfung von `error = output - target`.
- Eine erfolgreiche Prüfung setzt die Einschätzung automatisch auf «ja».
  Eine anschliessende Antwortänderung hebt die automatische Bestätigung auf.

Die Navigation verwendet fünf Zustände:

| Zustand | Farbe | Bedeutung |
| --- | --- | --- |
| offen | Grau | Noch keine Eingabe |
| begonnen | Hellblau | Eingabe vorhanden, noch nicht vollständig eingeschätzt |
| erledigt | Grün | Einschätzung «ja» |
| unsicher | Orange | Einschätzung «teilweise» |
| falsch | Rot | Einschätzung «noch nicht» |

Bei mehreren Teilfragen hat Rot Vorrang vor Orange. Grün erscheint erst,
wenn alle Teilfragen positiv eingeschätzt sind. Ohne negative Einschätzung,
aber mit noch offenen Teilfragen bleibt die Aufgabe hellblau.
Aufgaben ohne Fragen erhalten einen «erledigt»-Haken.

Im Smileys-Blatt ist Kapitel 7 die orange hervorgehobene Lernkontrolle mit
eckigerem Symbol (`assessment: true`). Kapitel 8 ist die optionale Vertiefung
mit rundem, blau umrandetem Symbol (`optional: true`); optionale Aufgaben
zählen nicht zum regulären Fortschritt.

## 7. Screenshot-Konzept

- Ein `shot(id, label)`-Feld fordert genau ein Bild mit vorgegebenem Namen.
  Für mehrere Ansichten gibt es getrennte Felder.
- Zwei Screenshot-Felder derselben Frage stehen auf breiten Displays
  nebeneinander und auf schmalen Displays untereinander.
- Einfügen per Clipboard-Schaltfläche, Strg/Cmd+V, Drag-and-drop oder Dateiauswahl.
- Bilder werden auf maximal 1600 Pixel Breite verkleinert.
- `refs: [{ shot: 'screenshot-id', label: '...' }]` bindet gezielt frühere
  Bilder als Vergleich ein, nicht pauschal alle Bilder einer Frage.
- Bilder aus derselben Aufgabe oder der unmittelbar vorherigen Teilfrage
  werden nicht zusätzlich wiederholt. Ältere Vergleichsbilder bleiben erhalten.
- «Screenshots» öffnet die Übersicht aller eingefügten Bilder mit Namen,
  Vorschau, Vergrösserung und Sprung zum jeweiligen Upload-Feld.

## 8. Speicherung und Datenschutz der Arbeitsblätter

- Antworten, Namen und Status: `localStorage`, Schlüssel `nnpws:<id>:v1`.
- Bilder: IndexedDB-Datenbank `nnpws`.
- «Meine Daten» exportiert und importiert Antworten samt Bildern als JSON
  im Format `nnplayground-worksheet`, Version 1.
- Fehlende Bilder und Speicherfehler werden beim Sichern gemeldet; ein
  unvollständiger Import ersetzt den bisherigen Stand nicht.
- Keine serverseitige Abgabe und keine automatische Übertragung dieser
  Arbeitsblatt-Antworten an eine Lehrperson.
- Daten sind an Gerät, Browserprofil und Origin gebunden. Insbesondere
  localhost und 127.0.0.1 haben getrennte Speicherstände.
- Browserdaten sind kein dauerhaftes Backup. Regelmässige Datei-Sicherungen
  sind wichtig; Löschen und Rückgängig-Funktionen sind vorhanden.
- Testdaten bei Bedarf gezielt über «Meine Daten > Alles löschen» entfernen,
  nicht automatisch beim Laden der Seite.

## 9. Infotexte und Build-Abhängigkeiten

[infotext_de.html](infotext_de.html) und [infotext_en.html](infotext_en.html)
sind die Quellen der zweisprachigen App-Erklärungen.
[scripts/build-infotext.mjs](scripts/build-infotext.mjs) erzeugt daraus den
markierten Infotext-Bereich in index.html. Die Überschriften-IDs und ihre
Struktur müssen zwischen den Sprachversionen übereinstimmen.

[tooltiptext_de.html](tooltiptext_de.html) und
[tooltiptext_en.html](tooltiptext_en.html) enthalten die Hilfetexte der
Fragezeichen. Derselbe Build-Schritt bindet beide Sprachversionen in
index.html ein; ihre Tooltip-IDs müssen übereinstimmen. Die Sprachauswahl der
Infotexte steuert auch die Tooltips. Nach Änderungen an diesen Quelldateien
`npm run build` ausführen.

Der Arbeitsblatt-Generator liest Glossareinträge und Auszüge aus
infotext_de.html. Änderungen an Abschnitts-IDs oder Glossarbegriffen müssen
deshalb mit Arbeitsblättern und App-Verweisen abgestimmt werden.

## 10. Entwicklung und Prüfung

Nach dem Klonen: `npm install`. Die verfügbaren Skripte stehen in
[package.json](package.json).

| Befehl | Wirkung |
| --- | --- |
| `npm start` | Vollständiger Build, danach Webserver auf Port 8080 |
| `npm run dev` | Webpack-Watcher und Webserver auf Port 8080 |
| `npm run build` | Infotext, Arbeitsblätter und Produktions-Bundle bauen |
| `npm run build:worksheets` | Nur Arbeitsblätter neu generieren |
| `npm run check:unused` | TypeScript-Prüfung mit unbenutzten Variablen/Parametern |
| `npm test` | Gezielt automatisierte Regressionstests (nach dem Build) |

Lokal: App unter `http://localhost:8080/`, erstes Arbeitsblatt unter
`http://localhost:8080/worksheets/ab_smileys/`.

Der Entwicklungs-Watcher baut nur das TypeScript-Bundle. Änderungen an
Arbeitsblatt-Inhalten und Infotext-Quellen benötigen den jeweiligen Build.
Das Sigmoid-Overlay des Arbeitsblatts benötigt das Webpack-Bundle
`dist/sigmoid-worksheet.js`; der reine Arbeitsblatt-Build erzeugt es nicht.
Für Verhaltensänderungen zusätzlich gezielt im Browser prüfen: Bewertung und
Navigation, Speicherung nach Neuladen, Screenshot-Zuordnung und responsive
Darstellung. Das Produktions-Bundle verwendet eine separate Source-Map;
die grossen Beispielprojekte werden weiterhin gemeinsam eingebunden.

## 11. Deployment und Grenzen

[.github/workflows/deploy-gh-pages.yml](.github/workflows/deploy-gh-pages.yml)
baut bei Push auf main oder manuellem Start und veröffentlicht App und
Arbeitsblätter über GitHub Pages:
`https://nicolasruh.github.io/nnplayground/`.
Die Haupt-README verweist ausserdem auf `https://nnplayground.com`.

Das Pages-Artefakt enthält index.html, main.css, favicon.ico, dist/,
Projekts/ und worksheets/. Das Docker-/nginx-Setup liefert dieselben
Bestandteile aus. Beide Buildwege verwenden Node 24; Pages prüft zusätzlich
TypeScript und die Regressionstests. Dependabot schlägt monatlich Updates für
GitHub Actions und Docker-Images vor. Bei einem Node-Versionswechsel müssen
Workflow und Docker-Build weiterhin miteinander abgeglichen werden.

Noch nicht umgesetzt sind eine Lehreransicht zum Einlesen mehrerer
Arbeitsblatt-Sicherungen, Zeitmessung pro Kapitel und Screenshot-Annotationen.
Für diese Erweiterungen gibt es noch keinen serverseitigen Unterbau.
