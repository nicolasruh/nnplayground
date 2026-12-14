# Wie entscheidet ein Neuron?

## Gewichte, Bias und Aktivierungsfunktion im Perceptron

**Arbeitsstand:** Nur-Text-Fassung v2; Layout und Abbildungen folgen später  
**Dauer:** ca. 45 Minuten plus optionale Erweiterungen

---

## Das kannst du nach diesem Arbeitsblatt

- Den `output` eines Neurons anhand seiner `inputs`, `weights` und seines `bias` nachvollziehen.
- Die gewichtete Summe berechnen und Werte der `sigmoid function` grafisch ablesen.
- Passende `weights` für AND und OR finden und überprüfen.
- Den `bias` als einstellbaren Threshold erklären.

## Startklar

Öffne NNPlayground: <https://nicolasruh.github.io/nnplayground/>

Hinweis: Du solltest bereits wissen (oder herausfinden), wie man ein Projekt lädt, ein `sample` in der data-Tabelle auswählt und den `output` in der `network visualisation` abliest.

Arbeite nach Möglichkeit zu zweit. Wechselt euch beim Bedienen der App und Protokollieren ab.

---

## CA. 10 MIN

# 1. Wie berechnet ein Neuron seinen Output?

Das Verhalten eines Netzes hängt von seinen `weights` ab. Doch wie entsteht aus den `inputs` und `weights` ein `output`?

Wähle unter `Projects` das Projekt `perceptron`. Bei diesem Netz führen zwei `inputs` direkt zu einem einzelnen `output neuron`, ohne `hidden layer`.

## Gewichtete Summe und Bias

Das Neuron multipliziert jeden eingehenden Wert mit dem zugehörigen `weight` und addiert die Ergebnisse. Dazu kommt der `bias`: In der Visualisierung wird er durch ein `bias node` mit festem Wert 1 und eigenem `weight` dargestellt.

Für die beiden `inputs` A und B ergibt sich:

> **Gewichtete Summe:**  
> \(z = A\cdot w_A + B\cdot w_B + 1\cdot w_{bias}\)

## Die Sigmoid Function

Die gewichtete Summe kann beliebig gross oder klein sein. Die Aktivierungsfunktion (`activation function`) sorgt dafür, dass der `output` zwischen 0 und 1 liegt. In NNPlayground ist dies die `sigmoid function`:

> \(output = \sigma(z)\)

**[ABBILDUNG – Platzhalter]**

> **Abb. 1 · Graph der sigmoid function. Horizontale Achse: gewichtete Summe z (ca. −6 bis +6); vertikale Achse: output (0 bis 1). Die Werte bei −2, 0 und +2 lassen sich über Hilfslinien gut ablesen.**

**Merke**

Bei grossen negativen Summen liegt der `output` nahe 0, bei grossen positiven Summen nahe 1. Bei z = 0 beträgt der `output` genau 0.5. Wir verwenden für eine einfache binäre Entscheidung die Schwelle 0.5: Werte darunter entsprechen 0, Werte darüber 1.

### Aufgabe 1

Lies die Werte aus Abb. 1 ab. Runde auf eine Nachkommastelle. Du musst die `sigmoid function` nicht von Hand berechnen.

| Gewichtete Summe z | −2 | 0 | +2 |
|---:|---:|---:|---:|
| Output |  |  |  |

*Musterlösung: ca. 0.1, 0.5, 0.9.*

### Aufgabe 2

Klicke unter `Weights` auf `edit or load weights via JSON` und übernimm folgendes Weight-Set:

```json
[[[0, -4, 2]]]
```

Die drei Zahlen stehen für das `weight` von A, das `weight` von B und das `bias weight`. Die `targets` interessieren uns im Moment noch nicht.

**[ABBILDUNG – Platzhalter]**

> **Abb. 2 · Perceptron mit den inputs A und B, bias node und den weights 0, −4 und +2.**

### Aufgabe 3

Wähle in der data-Tabelle `sample 1` (A = 0, B = 0). Die gewichtete Summe beträgt:

> \(z = 0\cdot 0 + 0\cdot(-4) + 1\cdot 2 = 2\)

a) Öffne in der App das interaktive Sigmoid-Schaubild. Wähle z = 2 per Mausklick im Graphen und lies den `output` ab.  
b) Vergleiche mit dem `output` in der `network visualisation`.

*Musterlösung: Beim Ablesen ungefähr 0.9; die App berechnet genauer etwa 0.88.*

**[ABBILDUNG – Platzhalter]**

> **Abb. 3 · Network visualisation für sample 1: inputs, bias node, weights, gewichtete Summe und output.**

[Redaktioneller Hinweis: Die genaue Bezeichnung des Bedienelements zum Öffnen des interaktiven Sigmoid-Overlays wird nach dessen Integration in die App ergänzt.]

---

## CA. 8 MIN

# 2. Die Network Visualisation lesen

### Aufgabe 4

Wähle `sample 2` (A = 0, B = 1).

a) Lies die Werte aus der Visualisierung ab:

| Weight von A | Weight von B | Bias weight | Gewichtete Summe z | Output |
|---|---|---|---|---|
|  |  |  |  |  |

b) Warum ist der `output` kleiner als bei `sample 1`?

*Musterlösung: 0, −4, +2, −2, ca. 0.12. B trägt wegen seines negativen weights nun −4 zur Summe bei.*

### Aufgabe 5

Berechne die gewichteten Summen für `samples` 3 und 4. Wähle die berechneten z-Werte im interaktiven Sigmoid-Graphen und lies die ungefähren `outputs` ab (eine Nachkommastelle). Wähle erst danach die `samples` in der data-Tabelle zum Vergleich aus.

| Sample | A | B | Gewichtete Summe z | Output (Graph) | Output (Visualisation) |
|---:|---:|---:|---:|---:|---:|
| 3 | 1 | 0 |  |  |  |
| 4 | 1 | 1 |  |  |  |

*Musterlösung: Sample 3: z = 2, ca. 0.9 (0.88). Sample 4: z = −2, ca. 0.1 (0.12).*

### Aufgabe 6

a) Welche der beiden Variablen A und B beeinflusst den `output`?  
b) Welche logische Funktion führt das Perceptron aus? Begründe anhand der `weights`.

*Musterlösung: Nur B hat Einfluss, da das weight von A gleich 0 ist. Bei B = 0 ist der output hoch, bei B = 1 niedrig: NOT B.*

**Merke**

Positive `weights` verstärken, negative `weights` verringern die gewichtete Summe, wenn der zugehörige eingehende Wert steigt. Ein `weight` von 0 unterbindet den Einfluss dieser Verbindung. Der `bias` verschiebt die Summe immer um denselben Wert.

---

## CA. 15 MIN

# 3. Ein Perceptron für AND programmieren

AND liefert nur dann 1, wenn beide `inputs` 1 sind. Die passenden `targets` enthält das geladene Projekt bereits:

| A | B | AND target |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 0 |
| 1 | 0 | 0 |
| 1 | 1 | 1 |

**[ABBILDUNG – Platzhalter]**

> **Abb. 4 · Perceptron für AND: zwei positive input weights und ein negativer bias; daneben die vier AND-Fälle.**

### Aufgabe 7

Finde möglichst einfache ganzzahlige `weights` für AND. Wähle zwei positive Input-Weights und einen negativen `bias` so, dass nur im letzten Fall eine positive Summe entsteht. Überprüfe bei Bedarf den `output` im interaktiven Sigmoid-Graphen.

| A | B | Rechnung für z | Erwartete Entscheidung |
|---:|---:|---|---:|
| 0 | 0 |  | 0 |
| 0 | 1 |  | 0 |
| 1 | 0 |  | 0 |
| 1 | 1 |  | 1 |

Mein Weight-Set [A, B, bias]:

*Musterlösung: z. B. [4, 4, −6], mit den Summen −6, −2, −2 und +2.*

### Aufgabe 8

Stelle deine `weights` in der App ein. Überprüfe alle vier `samples` und korrigiere bei Bedarf dein Weight-Set.

| Sample | A | B | Target | Output | Richtige Entscheidung? |
|---:|---:|---:|---:|---:|---|
| 1 | 0 | 0 | 0 |  |  |
| 2 | 0 | 1 | 0 |  |  |
| 3 | 1 | 0 | 0 |  |  |
| 4 | 1 | 1 | 1 |  |  |

*Musterlösung für [4, 4, −6]: ca. 0.00, 0.12, 0.12, 0.88; alle vier Entscheidungen korrekt (Schwelle 0.5).*

### Aufgabe 9

Finde und überprüfe ein zweites ganzzahliges Weight-Set für AND.

a) Bleiben die Entscheidungen gleich?  
b) Bei welchem Set liegen die `outputs` näher an 0 bzw. 1?

*Musterlösung: Beispielsweise [2, 2, −3]. Die Entscheidungen bleiben gleich, aber die outputs liegen weniger nahe an 0 und 1 als bei [4, 4, −6].*

### Aufgabe 10

Erkläre möglichst allgemein: Wie müssen `input weights` und `bias` zusammenspielen, damit das Perceptron AND ausführt?

*Musterlösung: Der bias ist negativ. Jeder der beiden positiven Input-Beiträge allein ist zu klein, um ihn auszugleichen. Nur beide Beiträge zusammen ergeben eine positive gewichtete Summe.*

**Merke**

Verschiedene Weight-Sets können dieselbe Aufgabe lösen. Die Entscheidungen sind gleich, auch wenn sich die konkreten `outputs` unterscheiden.

---

## CA. 8 MIN

# 4. Mit dem Bias aus AND ein OR machen

OR liefert bereits dann 1, wenn mindestens einer der beiden `inputs` 1 ist:

| A | B | OR target |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

### Aufgabe 11

Verändere an deinem AND-Netz nur den `bias`, sodass es neu OR ausführt. Überprüfe alle vier `outputs`.

*Musterlösung: Aus [4, 4, −6] wird z. B. [4, 4, −2]. Die outputs liegen ungefähr bei 0.12, 0.88, 0.88 und 1.00.*

### Aufgabe 12

Passe die `targets` an die OR-Regel an:

1. Öffne `edit in table` und ändere die `targets` bei `01` und `10` auf 1.
2. Benenne die Target-Spalte über `label targets` in OR um und speichere mit `set data`.
3. Überprüfe das Resultat mit `test with train data`.

**Hinweis:** Für die manuelle Einstellung der `weights` ist diese Änderung nicht nötig. Die `targets` geben das gewünschte Ergebnis an, beeinflussen aber nicht die vom Netz berechneten `outputs`.

*Musterlösung: Targets 0, 1, 1, 1. Die outputs bleiben beim Ändern der targets unverändert.*

### Aufgabe 13

Erkläre am Beispiel von AND und OR, wie der `bias` als einstellbare Schwelle (Threshold) wirkt.

*Musterlösung: Bei einem weniger negativen bias genügt bereits ein aktiver input, damit die Summe positiv wird. Bei AND müssen beide inputs aktiv sein, bei OR nur einer oder beide.*

---

## CA. 4 MIN

# 5. Abschluss

### Aufgabe 14

Ergänze die Sätze in Stichworten:

a) Ein positives `weight` …  
b) Ein negatives `weight` …  
c) Ein `weight` von 0 …  
d) Der `bias` …  
e) Die `sigmoid function` …

*Musterlösung: a) erhöht bei steigendem Eingabewert die Summe; b) verringert sie; c) verhindert den Einfluss der Verbindung; d) verschiebt die Summe und damit die effektive Schwelle; e) bildet die Summe auf einen Wert zwischen 0 und 1 ab.*

### Aufgabe 15

Bei grossen Netzen ist es kaum möglich, alle `weights` manuell einzustellen. Welche Aufgabe muss das `training` übernehmen?

*Musterlösung: Mithilfe der Abweichung zwischen output und target passende weights finden.*

---

# Optionale Vertiefung 1 · AND und OR gleichzeitig

### Zusatzaufgabe 1

Erweitere dein Netz so, dass es AND und OR gleichzeitig ausgibt:

1. Klicke bei `Output size` unter `Network architecture` einmal auf `+`.
2. Öffne `edit in table` und benenne über `label targets` die beiden Target-Spalten AND und OR.
3. Trage folgende `targets` ein und speichere mit `set data`:

| A | B | AND target | OR target |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 1 |

*Musterlösung: Die beiden Target-Spalten enthalten die Werte 0, 0, 0, 1 (AND) und 0, 1, 1, 1 (OR).*

### Zusatzaufgabe 2

Übertrage deine AND- und OR-Weights auf den ersten bzw. zweiten `output`. Teste alle vier `samples`.

Das Weight-Set hat die Struktur `[[[wA, wB, bias für AND], [wA, wB, bias für OR]]]`.

*Musterlösung: z. B. `[[[4, 4, -6], [4, 4, -2]]]`.*

### Zusatzaufgabe 3

Welche Bestandteile verwenden beide Aufgaben gemeinsam, welche sind unabhängig voneinander?

*Musterlösung: Gleiche inputs, eigene weights und bias für jeden output.*

**[ABBILDUNG – Platzhalter]**

> **Abb. 5 · Netz mit zwei inputs, zwei output neurons und getrennten Weight-Sets für AND und OR.**

---

# Optionale Vertiefung 2 · Vom Perceptron zum XOR-Netz

XOR liefert genau dann 1, wenn genau einer der beiden `inputs` 1 ist.

| A | B | XOR target |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

### Zusatzaufgabe 4

Lade das Projekt `XOR` und reduziere `Layers` von 3 auf 2. Versuche, passende ganzzahlige `weights` für XOR zu finden. Notiere mindestens zwei Weight-Sets und die jeweils falsch beurteilten `samples`.

*Musterlösung: Kein Weight-Set kann alle vier Entscheidungen gleichzeitig korrekt abbilden.*

### Zusatzaufgabe 5

Markiere die vier Kombinationen in Abb. 6 entsprechend ihrem `target` und versuche, die beiden Klassen durch eine gerade Linie zu trennen. Warum funktioniert das nicht?

*Musterlösung: Die Punkte jeder Klasse liegen diagonal gegenüber; sie lassen sich nicht durch eine einzige Gerade trennen.*

**[ABBILDUNG – Platzhalter]**

> **Abb. 6 · Die vier Input-Kombinationen im A-B-Koordinatensystem, zum Markieren der XOR-Klassen.**

### Zusatzaufgabe 6

Ergänze wieder eine `hidden layer` mit zwei Neuronen. Versuche zunächst selbst, passende `weights` für XOR zu finden.

**Hilfe 1:** Zerlege XOR in einfachere Teilaufgaben. Die beiden `hidden neurons` könnten OR und NAND (NOT AND) ausführen.

**Hilfe 2:** Wenn nötig, lade folgendes Weight-Set:

```json
[
  [[6, 6, -3], [-6, -6, 9]],
  [[6, 6, -9]]
]
```

Überprüfe alle vier `samples`. Welche Aufgaben übernehmen die beiden `hidden neurons` und das `output neuron`?

*Musterlösung: OR und NAND in der hidden layer, AND im output. Nur bei 01 und 10 sind beide hidden neurons stark aktiv. Outputs: ca. 0.1, 0.9, 0.9, 0.1.*

**[ABBILDUNG – Platzhalter]**

> **Abb. 7 · 2–2–1-Netz für XOR mit den activations der hidden neurons und des output neurons.**

### Zusatzaufgabe 7

Versuche nun, die `weights` durch `training` finden zu lassen:

1. Setze die `weights` mit `random weights` zurück.
2. Trainiere mit `learning rate = 0.3`, `momentum = 0`, `epochs = 1000`.
3. Überprüfe alle vier `samples` mit `test with train data`. Wiederhole den Versuch bei Bedarf mit neuen Zufallsgewichten.

a) Gelingt das Training jedes Mal?  
b) Sind die gelernten `weights` identisch mit dem bereitgestellten Set?

*Musterlösung: Die Ergebnisse variieren. Erfolgreiche Durchläufe können dieselbe Funktion mit unterschiedlichen weights abbilden.*

**Merke**

Nicht jede Aufgabe lässt sich mit jeder Netzwerkarchitektur lösen. Ein Perceptron kann XOR nicht abbilden; ein Netz mit einer geeigneten `hidden layer` hingegen schon.
