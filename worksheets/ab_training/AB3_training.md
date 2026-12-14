# AB3_training · Wie lernt ein Netz aus Beispielen?

## Training und gemeinsame Gewichte

- **Arbeitsstand:** Erste lokale Online-Version; noch nicht im Unterricht erprobt
- **Dauer:** ca. 45 Minuten Pflichtteil plus optionale Vertiefungen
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

# 5. Abschluss

**Ca. 5 Minuten**

### Aufgabe 10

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

# Optionale Vertiefung: Learning Rate

### Zusatzaufgabe 1

Setze die weights wieder auf `[[[0, 0, 0]]]`. Stelle momentum auf 0 und
trainiere sample 4 einmal mit learning rate `0.1`. Setze die weights erneut auf
null und wiederhole denselben Schritt mit learning rate `1`.

Vergleiche jeweils die Veränderung des weights von A. Was unterscheidet die
beiden Schritte?

**Musterlösung:** Bei learning rate 0.1 beträgt die Änderung 0.0125, bei 1
beträgt sie 0.125. Der zweite Schritt ist zehnmal so gross. Eine grössere
learning rate bedeutet aber nicht grundsätzlich besseres oder stabileres
Training.

# Optionale Vertiefung: Trainingsreihenfolge

### Zusatzaufgabe 2

Setze die weights auf null. Trainiere sample 4 zehnmal und danach sample 1
zehnmal. Notiere beide outputs. Setze die weights erneut auf null und trainiere
die beiden samples je zehnmal, diesmal abwechselnd. Vergleiche die Ergebnisse.

**Musterlösung:** Die Ergebnisse können sich unterscheiden, obwohl jedes der
beiden samples gleich oft trainiert wurde. Jeder Schritt beginnt mit den
weights, die durch alle vorherigen Schritte entstanden sind; deshalb kann die
Reihenfolge den Verlauf beeinflussen.

?? System: Dies ist ein Vergleich zweier Trainingsfolgen, kein vollständiges
AND-Training: Die samples 2 und 3 werden dabei nicht trainiert.
