# AB2_perceptron · Wie entscheidet ein Neuron?

## Gewichte, Bias-Knoten und Aktivierungsfunktion im Perceptron

- **Arbeitsstand:** Erste Online-Version; Zeitbedarf noch nicht im Unterricht erprobt
- **Dauer:** ca. 45 Minuten Pflichtteil plus optionale Vertiefungen
- **Niveau:** 11./12. Klasse
- **Fokus:** berechnen · beobachten · selbst einstellen

?? System: Ausgangspunkt ist die aktuelle Online-Version samt Musterlösungen.
`?? System:` beschreibt Besonderheiten der Umsetzung. Kleine Änderungen können
direkt vorgenommen werden; grössere Vorschläge und Anmerkungen mit `?? KOC:`
kennzeichnen. Alles gilt zunächst als Vorschlag. Näheres in der Anleitung
`prozess_ueberarbeitung.md`.

**Leitfrage:** Wie erzeugen weights und ein Bias-Knoten aus zwei inputs eine Entscheidung?

## Das kannst du nach diesem Arbeitsblatt

1. Den output eines Neurons aus seinen inputs, weights und dem Bias-Knoten nachvollziehen.
2. Gewichtete Summen berechnen und den output an der Sigmoid-Kurve ablesen.
3. Weights für AND und OR finden und die Wirkung des Bias-Knotens erklären.

## Startklar

Öffne die [NNPlayground-App](https://nicolasruh.github.io/nnplayground/) und dieses Arbeitsblatt nebeneinander. Du kannst direkt mit diesem Blatt anfangen; ein anderes Arbeitsblatt ist nicht vorausgesetzt.

Arbeite nach Möglichkeit zu zweit. Wechselt euch beim Bedienen und Protokollieren ab. Deine Eingaben werden in diesem Browser gespeichert; sichere sie regelmässig über **Meine Daten**.

Gib bei jeder Frage zuerst deine eigene Antwort ein. Danach kannst du die Musterlösung anzeigen und deine Antwort selbst einschätzen.

?? System: Die Online-Version enthält Felder für Name und optional Partner/in.
Glossarbegriffe öffnen ein Popover mit Kurzdefinition und Infotext-Verweis;
beim Bias-Knoten erklärt der Infotext auch die Abgrenzung zum Modell-Bias.
Musterlösungen erscheinen nach einer Eingabe; anschliessend ist eine
Selbsteinschätzung möglich. Aufgabe 1 hat zusätzlich eine Zahlenprüfung.
Aufgaben ohne Fragen erhalten stattdessen einen Erledigt-Haken.
Die Aufgabennummern werden online automatisch vergeben.

---

# 1. Wie berechnet ein Neuron seinen Output?

**Ca. 8 Minuten**

Wähle in der App ganz oben unter **Projects** das Projekt **perceptron**. Es lädt direkt. Unter **Data** siehst du vier Zeilen: Jedes sample ist ein Beispiel mit zwei inputs und einem gewünschten Ergebnis (target).

Wir nennen die inputs **A = i1** und **B = i2**. In der **network visualisation** unten führen beide direkt zu einem output-Neuron – ohne hidden layer. Klicke in der Data-Tabelle auf eine Zeile, um dieses sample anzuzeigen.

Das Neuron multipliziert jeden input mit seinem weight und addiert die Beiträge. Zusätzlich gibt es einen Bias-Knoten (bias node): Er hat immer den Wert 1 und ist über ein eigenes weight mit dem output-Neuron verbunden. Dieses weight nennen wir wBK.

Ein Bias-Knoten ist ein Bestandteil des Netzes. Er ist nicht dasselbe wie ein Bias im Sinne einer systematischen Verzerrung der Ergebnisse eines Modells.

**Gewichtete Summe:** z = A × wA + B × wB + 1 × wBK

Die Sigmoid-Aktivierungsfunktion bildet z auf einen output zwischen 0 und 1 ab. Für unsere binäre Entscheidung gilt: output unter 0.5 = 0, output ab 0.5 = 1. Bei z = 0 ist der output genau 0.5. Für unsere Weight-Sets vermeiden wir diesen Grenzfall.

![S-förmige Sigmoidkurve: bei z gleich minus zwei ungefähr 0.12, bei null 0.5 und bei zwei ungefähr 0.88.](img/sigmoid.svg)

**Abb. 1:** Sigmoid function: Die gewichtete Summe z wird in einen output zwischen 0 und 1 umgewandelt.

### Aufgabe 1

Lies die Werte in Abb. 1 ab. Runde auf eine Nachkommastelle; du musst die Funktion nicht von Hand berechnen.

Welche outputs ergeben sich für z = −2, 0 und +2?

**Musterlösung:** Ungefähr 0.1, 0.5 und 0.9.

?? System: Die statische Abbildung steht direkt über der Aufgabe; hier gibt es
keinen Link zum interaktiven Schaubild. Die Zahlenprüfung erwartet die drei
gerundeten Werte in dieser Reihenfolge.

### Aufgabe 2

Stelle ein erstes Weight-Set ein: Klicke unter **Weights** auf **edit or load weights via JSON**. Ersetze den gesamten Text durch `[[[0, -4, 2]]]` und bestätige mit **set weights**.

Die drei Zahlen sind die weights der Verbindungen von A, B und dem Bias-Knoten zum output-Neuron – in dieser Reihenfolge. Die eckigen Klammern gehören zum Format. Wir trainieren das Netz vorerst nicht.

![Inputs A und B sowie der Bias-Knoten mit dem festen Wert 1 führen mit den weights 0, minus 4 und plus 2 zum output-Neuron.](img/perceptron.svg)

**Abb. 2:** Das eingestellte Perceptron: Jede Verbindung hat ihr eigenes weight.

### Aufgabe 3

Klicke in der Data-Tabelle auf **sample 1**: A = 0, B = 0. Damit ist z = 0 × 0 + 0 × (−4) + 1 × 2 = 2.

Öffne das **Sigmoid-Schaubild**. Bewege die Maus im Graphen oder den Schieberegler auf z = 2 und lies den output an der y-Achse ab.

Lies den output im Graphen ab und vergleiche ihn mit dem output-Neuron in der network visualisation.

**Musterlösung:** Der output beträgt ungefähr 0.88, auf eine Nachkommastelle gerundet 0.9.

?? System: «Sigmoid-Schaubild» öffnet im Online-Blatt ein interaktives Overlay,
keine neue Seite. Die horizontale Mausposition bzw. der Schieberegler setzt z
und die gestrichelten Hilfslinien; der output wird an der y-Achse abgelesen,
nicht numerisch eingeblendet. Der Regler ist auch per Tastatur bedienbar und
stellt einen gerundeten output für Screenreader bereit. Das Overlay lässt sich
schliessen und wird auch in den Aufgaben 4, 5 und 7 über denselben Begriff
geöffnet. Die Online-Implementierung benötigt das entsprechende Webpack-Bundle;
Build-Hinweise stehen in der [README](../README.md).

---

# 2. Die Network Visualisation lesen

**Ca. 10 Minuten**

Die Zahlen an den Linien zeigen die weights; falls sie nicht angezeigt werden, fahre mit der Maus über die Verbindung. Fahre über das output-Neuron, um die Berechnung einschliesslich gewichteter Summe zu sehen.

### Aufgabe 4

Wähle sample 2: A = 0, B = 1. Berechne die Summe und prüfe sie in der Visualisierung und im **Sigmoid-Schaubild**.

Wie gross sind z und output? Warum ist der output kleiner als bei sample 1?

**Musterlösung:** z = 0 × 0 + 1 × (−4) + 2 = −2; output ≈ 0.12. Der aktive input B trägt wegen seines negativen weights −4 zur Summe bei.

### Aufgabe 5

Berechne zuerst die gewichteten Summen für samples 3 und 4. Lies die outputs im **Sigmoid-Schaubild** ab und vergleiche erst danach mit den beiden samples in der App.

Trage Summe und output ein:

| Fall | z | output Graph | output App |
|---|---|---|---|
| 3 · 10 | | | |
| 4 · 11 | | | |

**Musterlösung:** Sample 3: z = 2, output ≈ 0.9 (App ≈ 0.88). Sample 4: z = −2, output ≈ 0.1 (App ≈ 0.12).

### Aufgabe 6

Vergleiche alle vier Fälle.

Welcher input beeinflusst den output? Welche Regel beschreibt die Entscheidung?

**Musterlösung:** Nur B beeinflusst den output, weil das weight von A null ist. B = 0 ergibt 1, B = 1 ergibt 0: Das Netz führt NOT B aus.

**Merke:** Ein positives weight erhöht, ein negatives weight verringert die Summe, wenn der zugehörige input steigt. Ein weight von 0 unterbindet seinen Einfluss. Der Bias-Knoten trägt über sein weight einen festen Wert zur Summe bei.

---

# 3. Ein Perceptron für AND programmieren

**Ca. 12 Minuten**

AND bedeutet «A und B»: Das gewünschte Ergebnis ist nur dann 1, wenn beide inputs 1 sind. Die vorhandenen targets des Projekts beschreiben bereits diese Regel.

| A (i1) | B (i2) | AND target |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

### Aufgabe 7

Finde möglichst einfache ganzzahlige weights für AND. Wähle zwei positive input-weights und ein negatives weight für die Verbindung vom Bias-Knoten, sodass nur bei A = 1 und B = 1 eine positive Summe entsteht.

Hilfe, falls du nicht weiterkommst: Beginne mit wA = 4 und wB = 4. Wie negativ muss das weight vom Bias-Knoten sein, damit ein einzelner input nicht genügt, zwei inputs zusammen aber schon? Im **Sigmoid-Schaubild** kannst du die outputs überprüfen.

Notiere dein Weight-Set und die vier gewichteten Summen.

Weight-Set [wA, wB, wBK]: _______________

| Fall | z |
|---|---|
| 1 · 00 | |
| 2 · 01 | |
| 3 · 10 | |
| 4 · 11 | |

**Musterlösung:** Beispiel: [4, 4, −6]. Die Summen sind −6, −2, −2 und +2. Auch andere Weight-Sets sind möglich.

### Aufgabe 8

Stelle deine weights wie zuvor über **edit or load weights via JSON** ein. Beispiel für das Format: `[[[4, 4, -6]]]`. Bestätige mit **set weights**, wähle nacheinander alle vier samples und prüfe die outputs.

Trage die outputs und die jeweilige Entscheidung (0 oder 1) ein.

| Fall | output | Entscheidung |
|---|---|---|
| 1 · 00 | | |
| 2 · 01 | | |
| 3 · 10 | | |
| 4 · 11 | | |

**Musterlösung:** Für [4, 4, −6] ungefähr: 0.00 → 0, 0.12 → 0, 0.12 → 0, 0.88 → 1. Andere passende Weight-Sets ergeben andere outputs.

**Merke:** Bei AND reicht keiner der beiden positiven input-Beiträge allein, um den negativen Beitrag des Bias-Knotens auszugleichen. Beide zusammen ergeben eine positive Summe.

---

# 4. Mit dem Bias-Knoten aus AND ein OR machen

**Ca. 10 Minuten**

OR bedeutet «A oder B oder beide»: Das gewünschte Ergebnis ist 1, sobald mindestens ein input 1 ist.

| A (i1) | B (i2) | OR target |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

### Aufgabe 9

Verändere an deinem AND-Netz nur das weight der Verbindung vom Bias-Knoten, sodass es OR ausführt. Stelle das neue Weight-Set ein und überprüfe alle vier samples.

**a)** Welches weight für die Verbindung vom Bias-Knoten hast du gewählt? Welche outputs und Entscheidungen entstehen?

Weight-Set [wA, wB, wBK]: _______________

| Fall | output | Entscheidung |
|---|---|---|
| 1 · 00 | | |
| 2 · 01 | | |
| 3 · 10 | | |
| 4 · 11 | | |

**Musterlösung:** Aus [4, 4, −6] wird beispielsweise [4, 4, −2]. Die outputs sind ungefähr 0.12, 0.88, 0.88 und 1.00; die Entscheidungen sind 0, 1, 1, 1.

**b)** Erkläre anhand von AND und OR, wie das weight vom Bias-Knoten die Entscheidungsschwelle verschiebt.

**Musterlösung:** Ein weniger negatives weight vom Bias-Knoten lässt schon einen aktiven input genügen. Beim stärker negativen weight für AND müssen beide inputs aktiv sein.

**Hinweis:** Die targets in der App beschreiben weiterhin AND, auch wenn dein Netz nun OR berechnet. Deshalb kann die App für OR-Fälle einen error anzeigen. Targets ändern den output nicht. Du kannst sie in der optionalen Vertiefung anpassen.

---

# 5. Abschluss

**Ca. 5 Minuten**

### Aufgabe 10

Halte die wichtigsten Erkenntnisse fest.

**a)** Wie wirken positives, negatives und null Gewicht? Welche Rolle spielen Bias-Knoten und Sigmoidfunktion?

**Musterlösung:** Bei steigendem input erhöht ein positives weight die Summe, ein negatives verringert sie; bei null gibt es keinen Einfluss. Der Bias-Knoten verschiebt über sein weight die Summe, die Sigmoidfunktion bildet sie auf einen output zwischen 0 und 1 ab.

**b)** Bei grossen Netzen können wir nicht alle weights selbst einstellen. Welche Aufgabe muss das training übernehmen?

**Musterlösung:** Es verändert die weights anhand der Abweichung zwischen output und target, um passende Vorhersagen zu erreichen.

?? System: Der Abschluss ist online als Lernkontrolle hervorgehoben. Die beiden
Teilfragen haben eigene Antwortfelder und Musterlösungen.

---

# Optionale Vertiefung: Andere Weights und Targets

### Aufgabe 11

Finde und überprüfe ein zweites ganzzahliges Weight-Set für AND.

Bleiben die Entscheidungen gleich? Welche outputs liegen näher bei 0 und 1?

**Musterlösung:** Zum Beispiel [2, 2, −3] statt [4, 4, −6]: Die Entscheidungen sind gleich, aber bei [4, 4, −6] liegen die outputs näher an 0 beziehungsweise 1.

### Aufgabe 12

Setze dein OR-Weight-Set erneut ein. Klicke unter Data auf **edit in table**, ändere die targets bei 01 und 10 auf 1, benenne die Target-Spalte mit **label targets** in OR um und bestätige mit **set data**. Prüfe mit **test with train data**.

Welche targets stehen nun in der Tabelle? Hat das Ändern der targets die outputs verändert?

**Musterlösung:** Die targets sind 0, 1, 1, 1. Die outputs bleiben unverändert, solange inputs, Architektur und weights gleich bleiben.

---

# Optionale Vertiefung: AND und OR gleichzeitig

### Aufgabe 13

Lade das Projekt **perceptron** erneut. Erhöhe unter **Network architecture** die **Output size** von 1 auf 2. Öffne **edit in table** und beschrifte über **label targets** die beiden Target-Spalten mit AND und OR.

Trage für die vier samples die target-Paare [0, 0], [0, 1], [0, 1], [1, 1] ein und bestätige mit **set data**. Stelle anschliessend über **edit or load weights via JSON** die weights `[[[4, 4, -6], [4, 4, -2]]]` ein. Teste alle vier samples.

Was verwenden die beiden Entscheidungen gemeinsam? Was hat jedes output-Neuron für sich?

**Musterlösung:** Beide output-Neuronen verwenden dieselben inputs und denselben Bias-Knoten. Jedes besitzt eigene input-weights und ein eigenes weight für seine Verbindung vom Bias-Knoten.

---

# Optionale Vertiefung: Vom Perceptron zum XOR-Netz

XOR bedeutet «entweder A oder B»: Nur wenn genau einer der inputs 1 ist, soll das Ergebnis 1 sein. Die vier targets sind 0, 1, 1, 0.

### Aufgabe 14

Lade unter Projects das Projekt **XOR**. Reduziere unter Network architecture die Anzahl **Layers** von 3 auf 2, sodass kein hidden layer mehr vorhanden ist. Versuche, weights für XOR einzustellen.

Notiere zwei Weight-Sets und die jeweils falsch beurteilten samples. Warum könnte das Netz Schwierigkeiten haben?

**Musterlösung:** Kein einzelnes Perceptron kann alle vier XOR-Fälle gleichzeitig korrekt trennen: Die beiden Klassen liegen im A-B-Koordinatensystem diagonal gegenüber und sind nicht durch eine einzige Gerade trennbar.

### Aufgabe 15

Ergänze wieder einen hidden layer mit zwei Neuronen. Versuche, selbst weights zu finden. Hilfe: Die hidden-Neuronen könnten OR und NAND (NOT AND) ausführen.

Falls nötig, gib dieses Weight-Set ein: `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]`. Prüfe alle vier samples.

Welche Aufgaben übernehmen die hidden-Neuronen und das output-Neuron?

**Musterlösung:** Die hidden-Neuronen nähern OR und NAND an; das output-Neuron verbindet sie wie AND. Die outputs liegen ungefähr bei 0.1, 0.9, 0.9 und 0.1.

### Aufgabe 16

Setze die weights mit **random weights** zurück. Wähle learning rate 0.3, momentum 0 und epochs 1000 und klicke **train**. Prüfe mit **test with train data**. Wiederhole den Versuch bei Bedarf.

Gelingt das Training jedes Mal? Sind die gelernten weights identisch mit dem vorgegebenen Set?

**Musterlösung:** Die Ergebnisse hängen unter anderem von den Zufallsgewichten ab; auch erfolgreiche Durchläufe können unterschiedliche Weight-Sets ergeben.

**Merke:** Ein einzelnes Perceptron kann XOR nicht abbilden; ein Netz mit einem geeigneten hidden layer hingegen schon.

?? System: Die drei Vertiefungskapitel sind online als optional gekennzeichnet
und zählen nicht zum Fortschritt des Pflichtteils.
