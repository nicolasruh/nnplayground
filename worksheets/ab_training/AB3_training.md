# AB3_training · Wie lernt ein Netz aus Beispielen?

## Training und gemeinsame Gewichte

- **Arbeitsstand:** Überarbeitete Online-Version; noch nicht im Unterricht erprobt
- **Dauer:** ca. 90 Minuten Pflichtteil plus optionale Vertiefungen
- **Niveau:** 11./12. Klasse
- **Fokus:** vorhersagen · trainieren · Veränderungen erklären

?? System: Diese eigenständige Inhaltsfassung enthält Musterlösungen und
Hinweise zur Online-Umsetzung. `?? System:` kennzeichnet solche Hinweise.
Kleine Änderungen können direkt vorgenommen, grössere Vorschläge und
Anmerkungen mit `?? KOC:` markiert werden; siehe `prozess_ueberarbeitung.md`.
Zeiten sind Richtwerte.

**Leitfrage:** Wie verändert das Training die weights – und was bedeutet das für andere Beispiele?

## Das kannst du nach diesem Arbeitsblatt

1. Inputs, target, output und error bei einem Beispiel unterscheiden.
2. Eine einzelne Gewichtsänderung für ein einfaches Netz nachvollziehen.
3. Erklären, warum das Training eines Beispiels auch andere outputs verändert.
4. Beschreiben, warum mehrere Beispiele wiederholt trainiert werden.
5. Trainingsverläufe, learning rates und Ergebnisse mehrerer Durchläufe vergleichen.

## Startklar

Öffne die [NNPlayground-App](https://nicolasruh.github.io/nnplayground/).
Ein anderes Arbeitsblatt ist nicht vorausgesetzt. Arbeite nach Möglichkeit zu
zweit; wechselt euch beim Bedienen und Protokollieren ab.

Wähle unter **Projects** das Projekt **perceptron**. Es enthält ein einfaches
Netz mit zwei inputs und einem output. Unter **Data** stehen vier Beispiele
(*samples*); alle sind als training samples markiert. Jeder target-Wert gibt
an, welchen output wir für dieses Beispiel möchten.

| Sample | A = i1 | B = i2 | target |
|---|---:|---:|---:|
| 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 1 | 1 |

Die Regel heisst **AND**: Nur wenn beide inputs 1 sind, ist das gewünschte
Ergebnis 1. Das Netz berechnet zunächst einen output zwischen 0 und 1. Für
eine Entscheidung ordnen wir outputs unter 0.5 der Klasse 0 und outputs ab
0.5 der Klasse 1 zu.

---

# 1. Ausgangslage: Was soll das Netz lernen?

**Ca. 7 Minuten**

Jede Verbindung zum output-Neuron hat ein veränderbares **weight**. Zusätzlich
gibt es einen Bias-Knoten mit dem festen Wert 1 und einem eigenen
Verbindungsgewicht. Seine Bezeichnung meint hier einen Bestandteil des Netzes,
nicht einen Bias im Sinne einer systematischen Modellverzerrung.

### Aufgabe 1

Stelle für den gemeinsamen Ausgangspunkt alle drei weights auf 0:

1. Klicke unter **Weights** auf **edit or load weights via JSON**.
2. Ersetze den Inhalt durch `[[[0, 0, 0]]]` und bestätige mit **set weights**.
3. Stelle unter **Training** die **learning rate** auf `0.3` und **momentum**
   auf `0`.

Die drei Zahlen sind die weights von A, von B und vom Bias-Knoten – in dieser
Reihenfolge. Klicke nacheinander in der Data-Tabelle auf sample 1 und sample 4
und lies die outputs in der **network visualisation** ab.

| Sample | target | output vor dem Training | error = output − target |
|---|---:|---:|---:|
| 1 · 00 | 0 | | |
| 4 · 11 | 1 | | |

**Musterlösung:** Für beide samples ist der output 0.5. Der error beträgt für
sample 1 also +0.5 und für sample 4 −0.5.

### Aufgabe 2

In welche Richtung müsste sich der output jeweils bewegen, damit er näher an
seinem target liegt? Können die beiden samples als einzelne, voneinander
unabhängige Speicherplätze im Netz betrachtet werden?

**Musterlösung:** Bei sample 1 müsste der output sinken, bei sample 4 steigen.
Die samples sind Datenbeispiele; sie besitzen keine eigenen Gewichte im Netz.
Beide werden mit denselben weights verarbeitet.

**Merke:** Der *error* ist hier die gerichtete Abweichung
**output − target**. Beim Training werden weights verändert; input und target
des Beispiels bleiben dabei gleich.

---

# 2. Einen Trainingsschritt nachvollziehen

**Ca. 13 Minuten**

Für dieses einzelne output-Neuron berechnet die App bei **momentum = 0** die
Änderung jedes eingehenden weights nach:

> Änderung = learning rate × (target − output) × output × (1 − output) × eingehender Wert

Der Faktor `output × (1 − output)` berücksichtigt, wie empfindlich die
Sigmoidfunktion auf eine Änderung der gewichteten Summe reagiert. Du musst ihn
für diese Aufgabe nicht herleiten. Für eine Verbindung vom Bias-Knoten ist der
eingehende Wert immer 1.

### Aufgabe 3

Wähle **sample 4** (A = 1, B = 1, target = 1). Vor dem Training sind alle
weights 0 und der output ist 0.5.

Berechne die Änderung des weights von A:

> 0.3 × (1 − 0.5) × 0.5 × (1 − 0.5) × 1 = ?

Wie gross sind die Änderungen der beiden anderen weights? Notiere anschliessend
das neue Weight-Set `[wA, wB, wBK]`.

**Musterlösung:** Jede Änderung beträgt +0.0375: Auch bei B und beim
Bias-Knoten ist der eingehende Wert 1. Aus `[0, 0, 0]` wird
`[0.0375, 0.0375, 0.0375]`.

### Aufgabe 4

Prüfe deine Rechnung: Kontrolliere, dass sample 4 ausgewählt ist, und klicke
**einmal** auf **train current sample**. Lies die weights unter **Weights**
und den output in der network visualisation ab.

Stimmen Richtung und Grössenordnung mit deiner Rechnung überein? Warum zeigt
die App die weights nicht unbedingt mit genau vier Nachkommastellen an?

**Musterlösung:** Alle drei weights steigen auf 0.0375; der output steigt von
0.50 auf ungefähr 0.53. Die Vorschau unter Weights zeigt gerundet etwa 0.037
bzw. 0.038; der intern verwendete Wert wird dadurch nicht auf drei
Nachkommastellen reduziert.

?? System: Online gibt es keine exakte Prüfung der angezeigten dritten
Nachkommastelle; die Vorschau ist gerundet.
Der rechnerische Wert 0.0375 und die Anzeige können sich daher unterscheiden.

### Aufgabe 5

Wechsle nun zu **sample 1**. Lies seinen output erneut ab und vergleiche ihn mit
dem Ausgangswert. Hat sich sein error verbessert oder verschlechtert? Erkläre,
welche Verbindung für diesen Fall eine Rolle spielt.

**Musterlösung:** Der output steigt von 0.50 auf ungefähr 0.51. Weil das target
0 ist, wird der error grösser: Für dieses sample ist die Änderung schlechter.
Bei A = 0 und B = 0 tragen die beiden input-Verbindungen nichts zur Summe bei;
die veränderte Verbindung vom Bias-Knoten erhöht sie.

**Merke:** Training an einem sample kann einem anderen helfen oder schaden.
Alle samples verwenden dieselben weights; das Netz speichert nicht für jedes
sample einen separaten output.

---

# 3. Ein Beispiel mehrfach trainieren

**Ca. 10 Minuten**

### Aufgabe 6

Wähle wieder **sample 4**. Klicke noch **19-mal** auf
**train current sample**, sodass es seit dem Zurücksetzen insgesamt 20-mal
trainiert wurde. Beobachte den output und die weights.

Notiere den output von sample 4 und wechsle danach zu sample 1. Notiere auch
dessen output und vergleiche beide mit ihren targets.

**Musterlösung:** Bei den angegebenen Ausgangswerten und Einstellungen liegt
sample 4 nach 20 Schritten bei ungefähr 0.78 und damit näher bei target 1.
Sample 1 liegt bei ungefähr 0.61 und damit weiter von target 0 entfernt als
zuvor. Kleine Abweichungen durch gerundetes Ablesen sind möglich.

### Aufgabe 7

Trainiere jetzt **sample 1 genau einmal**. Vergleiche die drei weights vor und
nach diesem Schritt und wähle anschliessend wieder sample 4.

Welche weights ändern sich bei diesem Schritt? Was passiert mit den outputs der
beiden samples? Begründe mithilfe der eingehenden Werte 0, 0 und 1.

**Musterlösung:** Die input-weights bleiben bei diesem Schritt unverändert:
Ihre eingehenden Werte sind 0. Das weight vom Bias-Knoten sinkt, da dessen
eingehender Wert 1 und der output von sample 1 zu hoch ist. Dadurch sinken die
outputs beider samples; sample 1 wird besser, sample 4 etwas schlechter.
Ungefähr: sample 1 von 0.61 auf 0.60, sample 4 von 0.78 auf 0.78
(ungerundet etwa 0.784 auf 0.777).

?? System: Weil die App outputs gerundet darstellt, kann der Unterschied bei
sample 4 klein erscheinen. Für den Vergleich Gewichtsvorschau und
Veränderungsrichtung berücksichtigen; keine exakte Zahlenprüfung vorsehen.

---

# 4. Mit allen Beispielen lernen

**Ca. 10 Minuten**

Eine **epoch** verarbeitet jedes als training sample markierte Beispiel einmal.
Die Reihenfolge wird vor jeder epoch zufällig gemischt. In dieser App wird nach
jedem Beispiel ein Gewichtsschritt ausgeführt, nicht erst am Ende der epoch.

### Aufgabe 8

Prüfe, dass bei allen vier samples in der Data-Tabelle **train?** angekreuzt
ist. Klicke fünfmal auf **train 1 epoch**. Die App zeigt dabei jeweils die
einzelnen Beispiele. Prüfe danach mit **test with train data** die vier
outputs und targets.

Wurde jedes Beispiel in diesen fünf Epochen gleich oft trainiert? Muss der
error jedes einzelnen Beispiels nach jeder epoch kleiner sein?

**Musterlösung:** Jedes der vier training samples wurde fünfmal präsentiert;
die Reihenfolge kann sich ändern. Der error eines einzelnen Beispiels muss
nicht in jeder epoch sinken, weil die Schritte für andere samples dieselben
weights verändern.

### Aufgabe 9

Schliesse das Testfenster mit **close**. Stelle **epochs** auf `500` und klicke
auf **train**. Warte bis zum Ende, schliesse den Trainingsgraphen mit **close**
und teste erneut mit **test with train data**.

Vergleiche die vier outputs mit den targets. Welche AND-Entscheidungen trifft
dein Netz? Warum ist ein guter Vergleich aller vier Fälle aussagekräftiger als
ein Blick auf sample 4 allein?

?? System: Online stehen eine Tabelle für die vier outputs und Entscheidungen
sowie ein separates Erklärungsfeld zur Verfügung.

**Musterlösung:** Typischerweise liegen die outputs der ersten drei samples
unter 0.5 und der output von sample 4 darüber: Das Netz bildet AND für diese
vier Beispiele ab. Die genauen Zahlen hängen unter anderem von der zufälligen
Reihenfolge ab. Sample 4 allein zeigt nicht, ob die anderen drei Fälle ebenfalls
passend beurteilt werden.

**Hinweis:** Falls noch nicht alle vier Entscheidungen stimmen, trainiere
weitere 500 Epochen und teste erneut.

?? System: Trainingsergebnisse werden nicht auf feste Zahlen geprüft.

---

# 5. Cost und Gradient Descent

**Ca. 10 Minuten**

Der error ist die gerichtete Abweichung output − target eines outputs. Der loss
ist ein nicht negativer Fehlerwert für ein sample; der cost fasst die losses
der betrachteten samples als Durchschnitt zusammen. Je kleiner der cost, desto
besser passen die outputs insgesamt zu diesen targets.

Stell dir den cost als Höhe einer Landschaft vor: Die aktuelle Position
entspricht allen weights zusammen. Gradient Descent sucht schrittweise eine
Richtung bergab und verändert die weights entsprechend. Backpropagation liefert
dafür Informationen darüber, wie die weights den Fehler beeinflussen. Die
learning rate bestimmt die Schrittgrösse mit.

Das ist ein Bild, keine Garantie: In dieser App wird nach jedem einzelnen
training sample ein Schritt ausgeführt. Die Richtung kann deshalb wechseln und
der gemeinsame cost muss nicht nach jedem Schritt sinken.

### Aufgabe 10

Starte vom zuletzt trainierten AND-Netz. Schliesse das Testfenster mit **close**,
stelle **epochs** auf 100 und klicke **train**. Beobachte den Trainingsgraphen. Schliesse ihn mit **close** und teste
mit **test with train data**. Beschreibe den Verlauf und erkläre, was ein kleiner
cost über die vier training samples aussagt – und was nicht.

**Musterlösung:** Der cost sinkt typischerweise weiter oder verändert sich bei
bereits gutem Training nur wenig. Ein kleiner cost bedeutet passende outputs für
diese training samples, garantiert aber keine guten Vorhersagen für andere
Daten. Einzelne Schwankungen sind möglich.

### Aufgabe 11

Was entsprechen Position, Höhe und Schritt im Landschaftsbild? Warum müssen
nicht alle Schritte für jedes einzelne sample eine Verbesserung bringen?

**Musterlösung:** Die Position steht für das gesamte Weight-Set, die Höhe für
den gemeinsamen cost und ein Schritt für die Gewichtsänderungen. Ein Schritt
nach einem einzelnen sample kann anderen samples schaden, auch wenn das Training
insgesamt einen kleinen cost anstrebt.

---

# 6. Gleiche Aufgabe, verschiedene Trainingswege

**Ca. 18 Minuten**

Vergleiche bei allen Durchläufen dieselben vier AND-samples, dieselbe Architektur
und dieselben Einstellungen: learning rate 0.3, momentum 0 und 500 epochs.
Notiere jeweils die drei weights unter **Weights**, den cost im Testing-Fenster
und die vier Entscheidungen. Die Zahlen bei Weights sind gerundet.

### Aufgabe 12

Schliesse das Testfenster mit **close**. Stelle learning rate 0.3, momentum 0
und epochs 500 ein und setze die weights auf `[[[0, 0, 0]]]`. Klicke **train**,
schliesse den Graphen mit **close** und teste mit **test with train data**.
Notiere die vier outputs und den cost des ersten Laufs.

Schliesse das Testfenster. Klicke unter **Weights** auf **save weights via JSON**
und kopiere den vollständigen Text mit **copy to clipboard**. Füge ihn im
Arbeitsblatt ein und schliesse das Speicherfenster mit **close**. So sicherst du
die genauen Werte; die normale Vorschau ist gerundet. Alternativ kannst du die
weights mit **save weights to file** als Datei sichern.

Setze die weights erneut auf null und wiederhole Training und Test. Notiere auch
dieses Ergebnis. Schliesse das Testfenster; kopiere deinen gesicherten Text aus
dem Arbeitsblatt und füge ihn unter **edit or load weights via JSON** ein.
Falls du eine Datei gesichert hast, verwende stattdessen **load weights from
file**. Bestätige mit **set weights**. Architektur und Daten bleiben
unverändert. Teste ohne weiteres Training erneut und vergleiche outputs und cost
mit dem ersten Lauf. Der angezeigte Epochenzähler wird beim Laden zurückgesetzt.

**a)** Sichere den vollständigen Weight-Text des ersten Laufs für das spätere
Wiederherstellen.

**Musterlösung:** Hier stehen die von dir gesicherten vollständigen weights.
Sie hängen vom ersten Trainingslauf ab.

**b)** Vergleiche beide Weight-Sets, cost und Entscheidungen. Was kann trotz
gleichem Start einen Unterschied machen?

**Musterlösung:** Endgewichte und cost-Werte können leicht variieren, weil die
samples vor jeder epoch zufällig neu gemischt werden. Typischerweise erreichen
beide ähnliche cost-Werte und dieselben AND-Entscheidungen; ein konkretes
Ergebnis ist nicht garantiert.

**c)** Vergleiche den ersten Lauf mit dem wiederhergestellten Zustand. Was
bestimmt bei gleicher Architektur und gleichen inputs die outputs? Was gilt
für den cost bei denselben targets?

**Musterlösung:** Die outputs und der cost stimmen wieder überein, sofern die
vollständigen weights, Architektur und Daten unverändert sind. Bei fester
Architektur und Aktivierungsfunktion bestimmen die weights für einen gegebenen
input den output; bei gleichen targets damit auch den cost. Wie die weights
entstanden sind, spielt für diese Vorhersagen keine Rolle. Die weights allein
sichern nicht unbedingt den Zustand für identisches Weitertrainieren, etwa
frühere Änderungen für momentum.

?? System: Online gibt es ein Textfeld für das vollständige Weight-JSON und
eine Tabelle für die vier outputs vor und nach dem Wiederherstellen. Der
JSON-Text wird wie andere Antworten im Arbeitsblatt gespeichert.

### Aufgabe 13

Schliesse das Testfenster. Klicke **random weights**, trainiere und teste wie
zuvor. Wiederhole dies mit neuen Zufallsgewichten. Verändere Daten und
Trainingseinstellungen nicht. Vergleiche beide Ergebnisse mit Aufgabe 12.

**Musterlösung:** Unterschiedliche Startgewichte und Sample-Reihenfolgen können
zu unterschiedlichen Endgewichten führen. Bei der einfachen AND-Aufgabe sind
Trainingsergebnisse oft ähnlich gut und liefern dieselben Entscheidungen. Das
ist weder bei jedem Lauf noch für grössere Aufgaben garantiert.

?? System: Die Vergleiche der Durchläufe bieten jeweils eine Tabelle und ein
Erklärungsfeld. Die zufallsabhängigen Ergebnisse werden nicht auf feste Zahlen
geprüft.

---

# 7. Learning Rate und Momentum vergleichen

**Ca. 17 Minuten**

### Aufgabe 14

Schliesse das Testfenster mit **close** und setze die weights wieder auf
`[[[0, 0, 0]]]`. Stelle momentum auf 0 und
wähle sample 4. Klicke mit learning rate `0.1` einmal auf **train current
sample**. Setze die weights erneut auf null und wiederhole denselben Schritt
mit learning rate `1`.

Vergleiche jeweils die Veränderung des weights von A. Was unterscheidet die
beiden Schritte?

**Musterlösung:** Bei learning rate 0.1 beträgt die Änderung 0.0125, bei 1
beträgt sie 0.125. Der zweite Schritt ist zehnmal so gross. Eine grössere
learning rate bedeutet aber nicht grundsätzlich besseres oder stabileres
Training.

### Aufgabe 15

Setze die weights erneut auf null und trainiere alle vier AND-samples mit
momentum 0 und learning rate 0.1 für 100 epochs. Schliesse den Trainingsgraphen
mit **close** und notiere nach **test with train data** den cost. Schliesse das
Testfenster, setze die weights wieder auf null und wiederhole Training und Test
mit learning rate 1; schliesse den Graphen auch diesmal mit **close**. Vergleiche
cost und Entscheidungen. Was wurde verändert und was blieb gleich?

**Musterlösung:** Daten, Architektur, Startgewichte, momentum und Zahl der
Epochen blieben gleich. Die learning rate verändert die Schrittgrösse; die
Reihenfolge wird zusätzlich zufällig gemischt. Der grössere Wert lernt hier oft
schneller, garantiert aber nicht allgemein das bessere oder stabilere Ergebnis.

**Momentum** berücksichtigt neben dem aktuellen Schritt auch die vorherige
Gewichtsänderung. Es kann gleichgerichtete Schritte verstärken, bei wechselnder
Richtung aber auch über ein günstiges Ergebnis hinausführen.

### Aufgabe 16

Schliesse das Testfenster. Vergleiche momentum 0 und 0.8: Setze für jeden Lauf
die weights auf `[[[0, 0, 0]]]`, stelle learning rate 0.3 und epochs 100 ein
und trainiere. Schliesse den Trainingsgraphen mit **close** und prüfe mit
**test with train data**. Notiere cost und Entscheidungen und schliesse das
Testfenster mit **close**, bevor du den zweiten Lauf beginnst. Welche
Einstellung wurde geändert? Warum beweist ein einzelner Vergleich keine
allgemeingültige Rangfolge?

**Musterlösung:** Momentum verändert, wie stark die vorige Gewichtsänderung den
neuen Schritt beeinflusst. Die Ergebnisse können sich unterscheiden; zudem wird
die Reihenfolge der samples zufällig gemischt. Ein einzelner Versuch belegt
nicht, dass eine Einstellung immer besser ist.

---

# 8. Abschluss

**Ca. 5 Minuten**

### Aufgabe 17

Erkläre in eigenen Worten:

**a)** Welche Rolle spielen output und target bei einem Trainingsschritt?

**Musterlösung:** Der output ist die aktuelle Netzantwort, das target der
gewünschte Wert. Aus ihrer Abweichung wird bestimmt, wie die weights angepasst
werden sollen.

**b)** Was macht Backpropagation – ohne die Rechnung im Detail herzuleiten?

**Musterlösung:** Sie bestimmt aus der Abweichung und der Wirkung der
Verbindungen, in welche Richtung und wie stark die weights für dieses Beispiel
angepasst werden. Die learning rate bestimmt die Schrittgrösse mit.

**c)** Warum genügt es nicht, nur ein einziges sample immer wieder zu trainieren?

**Musterlösung:** Die gemeinsamen weights können sich dabei so verändern, dass
andere Beispiele schlechter beurteilt werden. Wiederholtes Training mit allen
Beispielen soll weights finden, die insgesamt gut zu den targets passen.

---

# Optionale Vertiefung: Trainingsreihenfolge

### Zusatzaufgabe 1

Falls das Testfenster noch offen ist, schliesse es mit **close**. Stelle
learning rate 0.3 und momentum 0 ein und setze die weights auf null.
Wähle sample 4 und klicke zehnmal auf **train current sample**; wähle danach
sample 1 und trainiere es zehnmal. Notiere beide outputs. Setze die weights
erneut auf null und trainiere die beiden samples je zehnmal, diesmal
abwechselnd. Vergleiche die Ergebnisse.

**Musterlösung:** Die Ergebnisse können sich unterscheiden, obwohl jedes der
beiden samples gleich oft trainiert wurde. Jeder Schritt beginnt mit den
weights, die durch alle vorherigen Schritte entstanden sind; deshalb kann die
Reihenfolge den Verlauf beeinflussen.

?? System: Dies ist ein Vergleich zweier Trainingsfolgen, kein vollständiges
AND-Training: Die samples 2 und 3 werden dabei nicht trainiert.

---

# Optionale Vertiefung: Training mit Smileys

Das Projekt **smileys** ist eine grössere eigenständige Klassifikationsaufgabe:
40 × 40 Pixel sind inputs, ein output beschreibt die Einschätzung von nicht
glücklich (0) bis glücklich (1). Einige Beispiele sind training samples, andere
test samples. Das Projekt lädt vortrainierte weights.

### Zusatzaufgabe 2

Falls das Testfenster noch offen ist, schliesse es mit **close**. Wähle unter
**Projects** das Projekt **smileys**. Stelle learning rate 0.3,
momentum 0 und epochs 500 ein. Klicke **random weights**, dann **train**.
Schliesse den Graphen mit **close**, teste mit **test with train data** und
notiere cost und auffällige outputs. Schliesse das Fenster, teste mit **test
with test data** und notiere auch hier cost und Auffälligkeiten.

Schliesse das Testfenster und wiederhole den gesamten Versuch mit **random
weights** und denselben Einstellungen. Vergleiche Trainings- und Testresultate
beider Läufe. Sind gute Trainingsergebnisse schon ein Beweis für gute
Vorhersagen bei neuen Beispielen?

**Musterlösung:** Die Ergebnisse variieren mit Startgewichten und Reihenfolge.
Oft werden die training samples in beiden Läufen gut angepasst; die Ergebnisse
bei test samples können sich stärker unterscheiden oder schlechter sein. Gute
Trainingswerte allein belegen keine gute Generalisierung.

?? System: Online werden die cost-Werte und Auffälligkeiten in einer Tabelle
festgegehalten. Grössere Netze können länger trainieren; Zahlen sind Beispiele,
keine automatisch geprüften Sollwerte.
