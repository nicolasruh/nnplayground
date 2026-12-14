# NNPlayground – Arbeitsplanung der Unterrichtsreihe

**Stand:** 3. November 2026  
**Zielgruppe:** 11./12. Klasse  
**Umfang:** grundsätzlich ca. 45 Minuten pro Arbeitsblatt, mit optionalen Erweiterungen  
**Status:** Arbeitsdokument; Reihenfolge, Zuschnitt und konkrete Projekte sind noch zu diskutieren

Diese Planung wurde als Ausgangspunkt in das Projekt übernommen. Das
bestehende AB 1 ist auf ca. 90 Minuten ausgelegt; die Angabe von ca. 45 Minuten
ist der grundsätzliche Richtwert für die weiteren Blätter. AB 1 und AB 2 sind
als Online-Versionen veröffentlicht. Beide haben
Inhaltsfassungen [AB1_smileys](ab_smileys/AB1_smileys.md) und
[AB2_perceptron](ab_perceptron/AB2_perceptron.md); der Zeitbedarf von AB 2 ist noch
nicht im Unterricht erprobt. Gemeinsamer Projektkontext und technische Grundlagen stehen in
[context.md](../context.md), Hinweise zur Umsetzung in [README.md](README.md).

## Didaktischer roter Faden

Die Reihe soll nicht primär nach Fachbegriffen gegliedert werden, sondern nach aufeinander aufbauenden **Erkenntnisproblemen**. Jedes Arbeitsblatt beginnt möglichst mit einer Beobachtung, Aufgabe oder Irritation, aus der sich der nächste Begriff oder Mechanismus ergibt.

> **Erleben → Gewichte verstehen → Lernen verstehen → Architekturgrenzen → Testen → Generalisieren → reale Daten → eigener Transfer**

Die Nummerierung bezeichnet nur eine tentative Reihenfolge für umfangreichere
Kurse. Jedes Blatt soll unabhängig bearbeitet werden können; Verweise auf
andere Blätter sind ergänzend und nennen neben einer allfälligen Nummer auch
deren Thema oder Titel. Ähnliche Anforderungen und Aufgabentypen werden
möglichst einheitlich umgesetzt.

AB 1 bietet einen allgemeinen Einstieg anhand einer bereits komplexeren
Beispielaufgabe. AB 2–4 vertiefen optional einzelne Mechanismen anhand sehr
einfacher Aufgaben. AB 5 und AB 6 sind zentral für das Verständnis der
andersartigen Informationsverarbeitung in neuronalen Netzen; anschliessend
folgt ein freieres Erkunden anhand grösserer Aufgaben.

Die ersten Schritte sind jeweils ausführlich erklärt und eng geführt. Später
steigen Tempo und Abstraktion; optionale Aufgaben ermöglichen Vertiefung.
Auch langsamere Lernende sollen die wesentlichen Kernpunkte geführt erreichen.

---

## Vorläufige Reihe

### AB1_smileys – Erkennt ein Netz ein Lächeln?

**Status:** vorläufig abgeschlossen; umgesetzt mit dem Smiley-Projekt.

**Leitproblem:** Ein neuronales Netz liefert bereits überraschend sinnvolle Klassifikationen – aber was verarbeitet es, wie wird sein Verhalten sichtbar und was verändert sich beim Training?

**Kern:**

- Ein Netz verarbeitet Inputs und erzeugt daraus einen Output beziehungsweise eine Prediction.
- Trainiert und getestet wird mit Beispielen (samples), die aus Input-Werten und einem Target bestehen.
- Das Verhalten des Netzes hängt wesentlich von seinen Gewichten (weights) ab.
- Gute Ergebnisse bei bekannten Beispielen bedeuten noch nicht automatisch gute Generalisierung.

**Setting:** Smiley-Klassifikation; App-Oberfläche kennenlernen, Samples testen, Gewichte zurücksetzen, neu trainieren und Trainings- mit Testergebnissen vergleichen.

**Übergang zu AB 2:** Wenn das Verhalten in den Gewichten steckt: Wie erzeugen Gewichte überhaupt eine Entscheidung?

---

### AB2_perceptron – Wie entscheidet ein Neuron?

**Status:** Erste Online-Version; Pflichtteil auf ca. 45 Minuten angelegt, mit optionalen Vertiefungen. Erprobung und allfällige Anpassung stehen noch aus.

**Leitproblem:** Können wir die Entscheidung eines sehr kleinen Netzes selbst durch passende Gewichte „programmieren“?

**Kern:**

- Inputs beeinflussen den Output unterschiedlich stark.
- Positive, negative und ungefähr neutrale Gewichte haben unterschiedliche Wirkungen.
- Die gewichteten Inputs werden zusammengeführt und durch die Aktivierungsfunktion in einen Output übersetzt.
- Das „Gelernte“ eines Netzes steckt wesentlich in seinen Gewichten.

**Mögliches Setting:** Ein einzelnes Neuron beziehungsweise Perceptron mit zwei Inputs; AND und OR zunächst ohne Training nur durch manuelles Einstellen der Gewichte erzeugen.

**Mögliche Erweiterung:** Von einem vorgegebenen Gewichtsmuster auf die Funktion schließen; Auswirkungen einzelner Gewichte systematisch untersuchen.

**Offene Punkte:**

- Welche Aktivierungsfunktion und welche Output-Schwelle sind für die Erklärung am klarsten?
- Wie wird das Gewicht der Verbindung vom Bias-Knoten besonders verständlich eingeführt?
- Nur AND und OR oder zusätzlich NOT beziehungsweise einfache geometrische Klassifikation?

---

### AB3_training – Wie lernt ein Netz aus Beispielen?

**Status:** [AB3_training](ab_training/AB3_training.md) liegt als erste lokale
Online-Version vor; noch nicht veröffentlicht oder im Unterricht erprobt.

**Leitproblem:** Wenn wir die Gewichte nicht selbst einstellen: Wie verändert das Netz sie – und warum kann das Lernen eines Beispiels ein anderes Beispiel wieder verschlechtern?

**Kern:**

- Supervised learning arbeitet mit Input, Target und der Abweichung zwischen Target und Output.
- Beim Training eines Samples werden gemeinsam verwendete Gewichte verändert.
- Ein Sample besitzt keinen eigenen separaten „Speicherplatz“ im Netz.
- Mehrere Samples müssen wiederholt und in sinnvoller beziehungsweise variierter Reihenfolge trainiert werden.
- Funktionale Grundidee von Backpropagation: Prediction → Error/Loss → Veränderungsrichtung der Gewichte bestimmen → Gewichte anpassen.

**Mögliches Setting:** Sehr kleine Klassifikationsaufgabe mit `train current sample` und `train 1 epoch`: erst ein Sample mehrfach trainieren, dann ein zweites; anschließend blockweises, abwechselndes und epochenweises Training vergleichen.

**Mögliche Erweiterung:** Einfluss der Learning Rate; mathematischer Exkurs zu Gradient beziehungsweise partiellen Ableitungen.

**Stand des Vorschlags:** Das vorhandene Perceptron-Projekt dient als
eigenständiger Einstieg. Ein Gewichtsschritt wird konkret berechnet;
Backpropagation wird darüber hinaus ohne Ableitungen erklärt. Zeitbedarf und
Verständlichkeit sind noch zu erproben.

---

### AB4_hiddenlayers – Wozu braucht ein Netz Hidden Layers?

**Status:** [AB4_hiddenlayers](ab_hiddenlayers/AB4_hiddenlayers.md) liegt als
erste lokale Online-Version vor; noch nicht veröffentlicht oder im Unterricht
erprobt.

**Leitproblem:** AND und OR funktionieren. Warum scheitert dasselbe Netz bei XOR trotz vieler Trainingsversuche?

**Kern:**

- Nicht jedes Problem lässt sich mit jeder Netzwerkarchitektur darstellen.
- Ein Misserfolg kann ein Trainingsproblem oder ein Architekturproblem sein.
- Ein Hidden Layer ermöglicht zusätzliche interne Repräsentationen.
- Die Architektur ist ein wesentlicher Bestandteil des Modells.

**Mögliches Setting:** AND trainieren → OR trainieren → nur die Targets zu XOR ändern → mit dem Perceptron bewusst scheitern → Hidden Layer ergänzen → erneut trainieren.

**Mögliche Erweiterung:** Ein gemeinsames Netz mit mehreren Outputs für AND, OR, XOR und eventuell NOT.

**Stand des Vorschlags:** Der Pflichtteil vergleicht Trainingsexperimente und
untersucht ein vorgegebenes XOR-Netz als Ausweichlösung. Die geometrische
Erklärung ist optional; die Zahl der Fehlversuche ist begrenzt. Zeitbedarf und
Umsetzbarkeit sind noch zu erproben.

---

### AB 5 – Hat das Netz wirklich die Regel gelernt?

**Leitproblem:** Wenn ein Netz alle Trainingsbeispiele richtig klassifiziert, hat es dann die von uns gemeinte Regel gelernt?

**Kern:**

- Endlich viele Trainingsbeispiele bestimmen die „gemeinte“ Regel nicht eindeutig.
- Trainingserfolg und Generalisierung sind verschieden.
- Testdaten werden zurückgehalten, um das Verhalten bei unbekannten Beispielen zu untersuchen.
- Einführung beziehungsweise Festigung von training sample, test sample, training error und test error.

**Mögliches Setting:** Analoge 5-Bit-Schüler-A/B-Aufgabe. Eine Person legt eine Regel fest und zeigt nur einen Teil der gelabelten Muster; die andere klassifiziert unbekannte Muster. Danach wird dasselbe Problem mit einem Netz umgesetzt.

**Mögliche Erweiterung:** Mehrere Gruppen verwenden dieselben Trainingsdaten, aber verschiedene gedachte Regeln; Vergleich der gefundenen Hypothesen.

**Offene Punkte:**

- Wie viele der 32 möglichen 5-Bit-Muster werden gezeigt beziehungsweise zurückgehalten?
- Werden die Karten gedruckt oder direkt in der App erzeugt?
- Soll die analoge und digitale Phase in eine oder zwei Lektionen aufgeteilt werden?

---

### AB 6 – Was braucht ein Netz, um gut zu generalisieren? + NN-Challenge

**Leitproblem:** Zwei Netze erhalten ähnlich viele Beispiele und erreichen gute Trainingsergebnisse. Warum funktioniert eines bei unbekannten Daten besser?

**Kern:**

- Gute Trainingsleistung ist nicht das eigentliche Ziel; entscheidend ist die Leistung auf unbekannten, repräsentativen Daten.
- Auswahl und Verteilung der Trainingsdaten beeinflussen die Generalisierung.
- Architektur, Trainingsdaten und Trainingseinstellungen wirken zusammen.
- Overfitting wird durch ein festes, nicht zum Training verwendetes Testset sichtbar.

**Mögliches Setting:** Zunächst vollständig überschaubare 3-Bit-Parität: Klasse 1 bedeutet ungerade Anzahl Einsen. Unterschiedliche Trainingssets untersuchen; anschließend eventuell auf 2×2 oder 3×3 erweitern.

**Klassen-Challenge:** Alle erhalten dasselbe feste Testset. Ziel ist die beste Testleistung am Ende der Lektion. Verändert werden dürfen – je nach gewünschtem Schwierigkeitsgrad – Trainingsdaten, Architektur und Trainingseinstellungen.

**Mögliche Erweiterung:** Ergebnisse mehrerer Durchläufe statistisch vergleichen; Challenge mit unbekanntem finalem Testset wiederholen.

**Offene Punkte:**

- Bleibt das Testset bis zum Schluss verborgen oder ist es sichtbar, aber gesperrt?
- Welche Veränderungen sind erlaubt, damit die Challenge fair und didaktisch sinnvoll bleibt?
- Welche Kennzahl entscheidet: Cost, Zahl korrekter Klassifikationen oder eine Kombination?
- Ist Parität als Challenge geeignet oder braucht es ein anschaulicheres Pixelproblem?

---

### AB 7 – Generalisierung, Bias und Grenzen

**Status:** flexibelster Kandidat zum Streichen, Zusammenlegen oder Ersetzen, da Smileys bereits in AB 1 verwendet werden.

**Leitproblem:** Ein Netz kann bei einem Testset gut abschneiden und trotzdem systematisch an bestimmten Varianten scheitern. Was hat es tatsächlich aus seinen Trainingsdaten übernommen?

**Kern:**

- Ein Netz lernt Regularitäten seiner Trainingsdaten, nicht automatisch die von Menschen gemeinte abstrakte Kategorie.
- Bias und Distribution Shift entstehen durch Auswahl und Verteilung der Daten.
- Systematische Variationen können Grenzen der Generalisierung sichtbar machen.
- Interne Aktivierungen dürfen vorsichtig interpretiert werden; nicht jedes Neuron entspricht einem leicht benennbaren Merkmal.

**Mögliche Settings:**

- Smiley-Variationen: Position, Größe, Drehung, Mundform, Augenform, invertierte Darstellung, nur Augen oder nur Mund.
- Alternativ ein anderes visuelles Pixelproblem, damit AB 1 nicht wiederholt wird.
- Erste gezielte Nutzung von Hidden Activations beziehungsweise Inspect-Ansichten.

**Offene Punkte:**

- Als eigenes Arbeitsblatt behalten oder mit AB 6 beziehungsweise AB 8 verbinden?
- Falls eigenes AB: Welches visuelle Projekt ersetzt die Smileys?
- Welche Form von „Bias“ soll altersangemessen und begrifflich sauber behandelt werden?

---

### AB 8 – MNIST: Ein reales Klassifikationsproblem untersuchen

**Leitproblem:** Eine hohe Gesamtgenauigkeit wirkt beeindruckend. Welche systematischen Fehler verbergen sich dahinter?

**Kern:**

- Generalisierung bleibt datenabhängig und kann für Untergruppen unterschiedlich gut funktionieren.
- Einzelne Fehlermuster können Hinweise auf den Datensatz und das Gelernte geben.
- Confidence ist keine Garantie für eine richtige Prediction.
- Ein realistisches Mehrklassenproblem benötigt mehrere Output-Neuronen.

**Mögliches Setting:** MNIST-mini; Ziffern gezielt variieren, zum Beispiel 1 mit oder ohne Haken, 7 mit oder ohne Querstrich, Verschiebung, Drehung und Strichdicke. Fehlklassifikationen sammeln und Hypothesen bilden.

**Mögliche Erweiterung:** Eigene kleine Testserie planen; Fehlermatrix beziehungsweise klassenweise Auswertung.

**Offene Punkte:**

- Wie viele Klassen und Beispiele sind in 45 Minuten sinnvoll?
- Soll die Mehrklassenentscheidung bereits formal erklärt werden?
- Welche Inspect-Funktionen der App tragen tatsächlich zur Erkenntnis bei?

---

### AB 9 – Transfer/Projekt: Dem Netz etwas Neues beibringen

**Leitproblem:** Wie plant man selbst ein kleines Machine-Learning-Experiment, das nicht nur die Trainingsdaten auswendig lernt?

**Kern:**

- Synthese der Reihe: Daten, Labels, Architektur, Training, Testen, Generalisierung und Bias.
- Eine Forschungsfrage muss so formuliert werden, dass sie mit geeigneten Daten überprüfbar ist.
- Entscheidungen und Ergebnisse werden dokumentiert und kritisch bewertet.

**Mögliches Setting:** QuickDraw oder ein eigenes Pixel-Klassifikationsproblem. Gruppen wählen Klassen, Datenmenge, Train/Test-Aufteilung, Architektur und Trainingseinstellungen.

**Mögliche Produkte:** Forschungsprotokoll, Kurzpräsentation, Modellkarte oder Wettbewerb mit gemeinsamem Testset.

**Offene Punkte:**

- Einzel- oder Gruppenarbeit?
- Eine oder mehrere Lektionen?
- Vorgegebene Projektoptionen oder vollständig offene Themenwahl?
- Einheitliche Bewertungskriterien für Modell und Reflexion?

---

## Übergreifende Entscheidungen für die weitere Planung

1. **Umfang der Reihe:** Bleibt es bei sieben obligatorischen Arbeitsblättern plus MNIST und Projekt, oder sollen AB 6 und AB 7 zusammengelegt werden?
2. **Rolle von AB 2 und AB 3:** Zwei getrennte Lektionen für Gewichte und Training oder ein längeres Doppel-Arbeitsblatt?
3. **Bias-Knoten:** Wie wird er eingeführt und vom Bias als systematischer Verzerrung unterschieden?
4. **Mathematische Tiefe:** Welche Inhalte gehören in den Pflichtteil, welche in Erweiterungsboxen?
5. **Begrifflichkeit:** Welche englischen App-Begriffe werden konsequent verwendet und welche deutschen Erklärungen jeweils ergänzt?
6. **Default-Projekte:** Welche Projekte und Startwerte müssen in der App stabil festgelegt werden, bevor die nächsten Arbeitsblätter entstehen?
7. **JSON-Projekte:** Welche Arbeitsblätter benötigen mitgelieferte, eindeutig versionierte Projektdateien?
8. **Musterlösungen:** Welche Ergebnisse sind deterministisch und welche müssen ausdrücklich als mögliche Versuchsergebnisse gekennzeichnet werden?

## Nächster Planungsschritt

Als Nächstes sollte **AB 2** konkretisiert werden:

- genaue Lernziele,
- verwendetes Netz und Datenset,
- benötigte App-Funktionen,
- Ablauf in Phasen,
- zentrale Beobachtungsfragen,
- Pflichtteil versus Erweiterung,
- gewünschtes Endprodukt beziehungsweise Lernkontrolle.

