# Online-Arbeitsblätter

Standalone-Arbeitsblätter zur NNPlayground-App. Reines HTML/CSS/JS, kein Server, kein Login: Eingaben bleiben im Browser der Schülerin bzw. des Schülers.

```
worksheets/
  arbeitsplanung.md    didaktischer Überblick über die Unterrichtsreihe
  prozess_ueberarbeitung.md  Zusammenarbeit und Überarbeitung der Inhaltsfassungen
  shared/
    worksheet.css      gemeinsames Layout aller Arbeitsblätter
    worksheet.js       gemeinsames Verhalten (Speichern, Screenshots, Navigation, Musterlösungen, Export)
    glossary.json      Fachbegriffe (Kurzdefinition + Verweis auf den Infotext der App)
  ab_smileys/
    AB1_smileys.md     didaktische Inhaltsfassung für AB 1
    content.mjs        Inhalt des Arbeitsblatts (hier schreibst du)
    img/               Abbildungen und Musterlösungs-Screenshots
    index.html         GENERIERT, nicht von Hand ändern
    AB1_NNPlayground_Smileys_v9_L.docx  frühere Word-Vorlage
  ab_perceptron/
    AB2_perceptron.md  didaktische Inhaltsfassung für AB 2
    content.mjs        Online-Inhalt von AB 2
    img/               Abbildungen für AB 2
    index.html         GENERIERT, nicht von Hand ändern
  ab_training/
    AB3_training.md    didaktische Inhaltsfassung für AB 3
    content.mjs        Online-Inhalt von AB 3
    index.html         GENERIERT, nicht von Hand ändern
  ab_hiddenlayers/
    AB4_hiddenlayers.md  didaktische Inhaltsfassung für AB 4
    content.mjs        Online-Inhalt von AB 4
    img/               Abbildung für AB 4
    index.html         GENERIERT, nicht von Hand ändern
scripts/build-worksheets.mjs
```

Build: `npm run build:worksheets` (läuft auch bei `npm run build` mit). Lokal ansehen: `npm start` und `http://localhost:8080/worksheets/ab_smileys/`. Das Deployment nach GitHub Pages kopiert den Ordner `worksheets/` mit.

Das interaktive Sigmoid-Schaubild von AB 2 benötigt zusätzlich das
Webpack-Bundle `dist/sigmoid-worksheet.js`. Bei Änderungen am Schaubild oder
nach einem frischen Klonen deshalb `npm run build` ausführen; der reine
Arbeitsblatt-Build erzeugt dieses Bundle nicht.

## Planung und Inhaltsquellen

Der allgemeine Projektkontext steht in [context.md](../context.md); die
[Arbeitsplanung](arbeitsplanung.md) beschreibt die Unterrichtsreihe.
Für neue Blätter liegt der didaktische Markdown-Entwurf im jeweiligen
Blattordner. Sobald ein Blatt online umgesetzt ist, wird der Entwurf bei
inhaltlichen Änderungen zusammen mit der technischen Quelle `content.mjs`
nachgeführt. Das generierte `index.html` wird nicht von Hand bearbeitet.
Der [Überarbeitungsprozess](prozess_ueberarbeitung.md) beschreibt
Systemhinweise und Kommentare direkt in diesen Inhaltsfassungen.

Die Inhaltsfassungen [AB1_smileys](ab_smileys/AB1_smileys.md) und
[AB2_perceptron](ab_perceptron/AB2_perceptron.md) liegen auch als
Online-Versionen veröffentlicht. Für AB 1 bleibt die frühere Word-Vorlage
erhalten. Später könnten DOCX-Fassungen aus den Online-Blättern unter Einbezug
ihrer Formatvorlagen erzeugt werden; dies ist noch nicht umgesetzt.

Jedes Arbeitsblatt verwendet in Inhaltsfassung, Online-Version und Planung
denselben Namen. Namen weiterer Blätter werden bei Bedarf gemeinsam festgelegt.
[AB3_training](ab_training/AB3_training.md) und
[AB4_hiddenlayers](ab_hiddenlayers/AB4_hiddenlayers.md) liegen als erste lokale
Online-Versionen vor; sie sind noch nicht im Unterricht erprobt.

Der gesamte Ordner `worksheets/` wird bei GitHub Pages und im Docker-Image
ausgeliefert. Dazu gehören auch Planungsdateien, Entwürfe und die Word-Vorlage;
sie sind somit öffentlich erreichbar.

## Neues Arbeitsblatt anlegen

1. Ordner `worksheets/ab_<name>/` mit `content.mjs` und `img/` anlegen (am einfachsten `ab_smileys/content.mjs` kopieren).
2. `npm run build:worksheets`. Das Skript baut jeden Ordner mit einer `content.mjs`.
3. `id` in `content.mjs` ist der Speicherschlüssel im Browser. Nicht mehr ändern, sobald SuS damit arbeiten.

## Aufbau von `content.mjs`

- `intro`: Blöcke vor dem ersten Kapitel (Lernziele, Startklar, Begriffe).
- `chapters`: Kapitel mit `id`, `title`, `time`, `blocks`. `numbered: false` für Kapitel ohne Nummer, `assessment: true` für die orange hervorgehobene Lernkontrolle mit eckigerem Symbol, `optional: true` für Vertiefungen (umrandetes Symbol, zählen nicht in den Fortschritt).
- Blocktypen: `text`, `merke`, `hinweis`, `info`, `list`, `table`, `figure`, `heading`, `goals`, `profile`, `task`.
- `task` hat `id`, `text`, optional `media` (Abbildungen im Aufgabenkasten) und `questions`. Ohne `questions` erscheint ein «erledigt»-Haken.
- Aufgaben- und Abbildungsnummern werden automatisch vergeben. Alle `id`s müssen im ganzen Blatt eindeutig sein und sind die Schlüssel der gespeicherten Antworten. Nach dem Einsatz also nicht umbenennen.

Markup in Texten: `**fett**`, `*kursiv*`, `[[term]]` oder `[[term|Anzeigetext]]` (Glossar-Popover, pro Kapitel nur beim ersten Vorkommen; `[[!term]]` erzwingt es), `{{ref:task-id}}` → «Aufgabe 7», `{{fig:figure-id}}` → «Abb. 3», `[Text](app:#anker)` → Link in die App. Leerzeile = neuer Absatz, Zeilen mit `- ` = Liste.

Mit `sigmoidExplorer: true` und `[Sigmoid-Schaubild](sigmoid:)` kann ein Blatt
das interaktive Sigmoid-Schaubild direkt in einem Dialog anbieten.

### Fragen (`questions`)

```js
{
  id: 'q-architektur',
  prompt: 'Welche Netzwerkarchitektur …?',
  fields: [line('Layer sizes:')],            // line | area (text) | shot(id, label) | resultTable (Tabelle)
  check: { type: 'numbers', values: [1600, 11, 1], ordered: true, hint: '…' },   // optional, Prüfen-Knopf
  refs: [{ shot: 'test-first-run', label: 'Testdaten – erster Durchlauf' }],     // optional, zeigt gezielt einen Screenshot
  solution: { text: '…', example: true, blocks: [...], criteria: ['…'] },        // optional
}
```

- **Prüfen** (`check`): `numbers` sucht die erwarteten Zahlen mit Vorzeichen im Antworttext (tolerant bei «17 623», «17'623»). `table` prüft Tabellen: erwartete Werte (`expected`, `tol`) und bei `consistency: true` den Output-Bereich 0 bis 1 sowie error = output − target. Eine erfolgreiche Prüfung setzt die Einschätzung automatisch auf «ja»; eine anschliessende Änderung der Antwort hebt diese Bestätigung wieder auf. Werte, die vom Projekt abhängen (z. B. `smileys.json`), nach Änderungen am Projekt neu kontrollieren.
- **Musterlösung** erscheint erst, wenn etwas eingegeben wurde. `example: true` markiert Lösungen, die vom Zufall abhängen («dein Ergebnis darf abweichen»). `criteria` werden als Checkliste zum Abhaken gezeigt. Danach schätzen sich die SuS selbst ein (ja / teilweise / noch nicht).
- **Screenshots**: `shot(id, label)` vergibt eine eindeutige, stabile ID und einen vorgegebenen Namen; jedes Feld nimmt standardmässig genau ein Bild auf. Wenn eine Aufgabe mehrere Bilder braucht, bekommt jedes Bild ein eigenes `shot`-Feld. Einfügen per Knopf «Aus Zwischenablage einfügen» (Clipboard API, Chrome/Edge fragen einmal nach Erlaubnis), per Strg/Cmd+V in das fokussierte gestrichelte Feld, Drag & Drop oder Dateiauswahl. Bilder werden auf max. 1600 px verkleinert und in IndexedDB gespeichert.
- Mit `refs: [{ shot: 'screenshot-id', label: '…' }]` bindet eine spätere Frage gezielt nur die genannten Screenshots als Vorschau ein. Bilder aus derselben Aufgabe oder der unmittelbar vorherigen Teilfrage werden nicht erneut angezeigt. Weiter zurückliegende Vergleiche bleiben erhalten. Zwei Screenshot-Felder einer Frage stehen auf ausreichend breiten Bildschirmen nebeneinander. Die Schaltfläche «Screenshots» oben öffnet eine Übersicht der eingefügten Bilder mit direktem Sprung zum jeweiligen Upload-Feld.
- **Navigationsfarben**: offen (grau), begonnen ohne Einschätzung (hellblau), «ja»/erledigt (grün), «teilweise»/unsicher (orange), «noch nicht»/falsch (rot). Bei mehreren Teilfragen gilt: Rot hat Vorrang vor Orange; Grün erscheint erst, wenn alle Teilfragen mit «ja» bewertet sind. Ansonsten bleibt die begonnene Aufgabe hellblau. Aufgaben ohne Fragen werden mit dem «erledigt»-Haken grün.

## Speicherung und Sicherung

- Text, Status und Namen: `localStorage` unter `nnpws:<id>:v1`. Screenshots: IndexedDB `nnpws`.
- Daten gelten pro Gerät, Browser-Profil und Webadresse. «Meine Daten» (oben rechts) exportiert alles in eine JSON-Datei (Format `nnplayground-worksheet`, Version 1) und lädt sie wieder. Diese Datei ist auch die Grundlage für eine spätere Lehrer-Übersicht.
- Fehlen beim Export referenzierte Bilder oder lassen sie sich beim Import nicht dauerhaft speichern, wird ein Fehler angezeigt. Ein fehlgeschlagener Import ersetzt den bisherigen Stand nicht.
- Löschen: einzelne Felder und Bilder (mit «Rückgängig»), ganze Kapitel, alles.
- Hinweis: Safari löscht Webseiten-Daten nach 7 Tagen ohne Besuch. Deshalb regelmässig sichern lassen.

## Noch nicht umgesetzt

Lehrer-Seite zum Einlesen mehrerer Sicherungsdateien, Zeitmessung pro Kapitel, Annotationen auf Screenshots.
