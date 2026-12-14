# AB2_perceptron · Wie entscheidet ein Neuron?

## Gewichte, Bias-Knoten und Aktivierungsfunktion im Perceptron

- **Arbeitsstand:** Überarbeitete Online-Version; Zeitbedarf noch nicht im Unterricht erprobt
- **Dauer:** ca. 90 Minuten Pflichtteil plus optionale Vertiefungen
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
4. Unterschiedliche Weight-Sets und ihren Einfluss auf die Entscheidungen vergleichen.
5. Die Grenze eines Perceptrons für XOR erklären und ein XOR-Netz mit hidden layer untersuchen.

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
schliessen und wird auch in den Aufgaben 4, 5, 7, 10 und 25 über denselben Begriff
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

**Hinweis:** Die targets in der App beschreiben weiterhin AND, auch wenn dein Netz nun OR berechnet. Deshalb kann die App für OR-Fälle einen error anzeigen. Targets ändern den output nicht.

---

# 5. Gleiche Entscheidung, andere Outputs

**Ca. 8 Minuten**

Verschiedene Weight-Sets können dieselben Entscheidungen erzeugen. Wir untersuchen
Entscheidung und output getrennt. Ein output nahe bei 0.5 liegt näher an der
Entscheidungsschwelle; das garantiert keine zuverlässige Vorhersage.

### Aufgabe 10

Vergleiche [2, 2, −3] und [4, 4, −6]. Berechne die Summen zunächst für sample
2 (01) und sample 4 (11), lies die outputs im **Sigmoid-Schaubild** ab und prüfe
sie in der App. Die übrigen Zeilen kannst du bei Bedarf ergänzen. Bleiben die
Entscheidungen gleich? Welche outputs liegen näher bei 0 und 1? Notiere Summen,
outputs und Entscheidungen für beide Sets.

**Musterlösung:** Die Summen sind −3, −1, −1, 1 beziehungsweise −6, −2, −2, 2.
Die outputs sind ungefähr 0.05, 0.27, 0.27, 0.73 beziehungsweise 0.00, 0.12,
0.12, 0.88. Beide Sets entscheiden 0, 0, 0, 1; das zweite liegt näher an 0 und 1.

?? System: Online gibt es zwei getrennte Tabellen und ein Erklärungsfeld. Das
Sigmoid-Schaubild öffnet sich auch hier als interaktives Overlay.

### Aufgabe 11

Vergleiche die Summen und die Position der outputs auf der Sigmoid-Kurve. Was
passiert beim Verdoppeln aller drei weights? Warum bleiben die Entscheidungen
gleich?

**Musterlösung:** Jede Summe wird verdoppelt, ihr Vorzeichen bleibt gleich.
Die outputs bleiben deshalb auf derselben Seite von 0.5, liegen aber weiter
von 0.5 entfernt. Ein einzelnes weight zu verdoppeln hätte nicht unbedingt
dieselbe Wirkung.

---

# 6. Inputs gezielt gewichten

**Ca. 7 Minuten**

Untersuche unterschiedliche input-weights. Die Entscheidungsschwelle bleibt
0.5 und das weight vom Bias-Knoten −3.

### Aufgabe 12

Betrachte [6, 2, −3]. Berechne zunächst für sample 2 (01) und sample 3 (10)
die gewichtete Summe und leite die Entscheidung ab. Kontrolliere in der App.
Notiere Summe, output und Entscheidung. Welcher input bestimmt die Entscheidung?
Die übrigen Tabellenzeilen sind freiwillig.

**Musterlösung:** Summen −3, −1, 3, 5; outputs ungefähr 0.05, 0.27, 0.95,
0.99; Entscheidungen 0, 0, 1, 1 entsprechen A. B beeinflusst den output, aber
bei diesen vier samples nicht die Entscheidung.

### Aufgabe 13

Vertausche die input-weights: [2, 6, −3]. Sage voraus, was sich ändert. Prüfe
die samples 2 und 3 in der App und vergleiche Summen, outputs und Entscheidungen.
Die übrigen Tabellenzeilen sind freiwillig.

**Musterlösung:** Summen −3, 3, −1, 5; outputs ungefähr 0.05, 0.95, 0.27,
0.99; Entscheidungen 0, 1, 0, 1 entsprechen B. Die Fälle 01 und 10 tauschen
ihre Ergebnisse.

### Aufgabe 14

Vergleiche mit [4, 4, −6]. Warum bestimmt bei den neuen Sets jeweils ein input
allein die Entscheidung? Ist der andere input deshalb wirkungslos?

**Musterlösung:** Der grössere Beitrag 6 übersteigt den festen Beitrag −3
allein, der kleinere Beitrag 2 nicht. Beide weights sind ungleich null: Auch
der kleinere input verändert Summe und output. Bei AND reicht kein Beitrag
allein.

---

# 7. Die Grenze des Perceptrons: XOR

**Ca. 15 Minuten**

XOR bedeutet «entweder A oder B»: Nur wenn genau einer der inputs 1 ist, soll das Ergebnis 1 sein. Die vier targets sind 0, 1, 1, 0.

### Aufgabe 15

Lade unter Projects das Projekt **XOR**. Reduziere unter Network architecture die Anzahl **Layers** von 3 auf 2, sodass kein hidden layer mehr vorhanden ist. Versuche, weights für XOR einzustellen.

Notiere zwei Weight-Sets und die jeweils falsch beurteilten samples. Warum könnte das Netz Schwierigkeiten haben?

**Musterlösung:** Kein einzelnes Perceptron kann alle vier XOR-Fälle gleichzeitig korrekt trennen: Die beiden Klassen liegen im A-B-Koordinatensystem diagonal gegenüber und sind nicht durch eine einzige Gerade trennbar.

Beim training verändert die App weights anhand der Abweichung vom target.
Ein misslungenes Training allein beweist nicht, dass es keine Lösung gibt.

### Aufgabe 16

Kontrolliere, dass alle vier XOR-samples training samples sind. Stelle learning
rate 0.3, momentum 0 und epochs 3000 ein. Klicke **random weights**, dann
**train**. Schliesse den Trainingsgraphen mit **close**, teste mit **test with
train data** und notiere die vier outputs und Entscheidungen. Schliesse das
Testfenster, starte mit **random weights** neu und wiederhole Training und Test.
Begrenze dich auf zwei Durchläufe.

Wie unterscheiden sich die Ergebnisse? Löst ein Durchlauf alle vier XOR-Fälle?
Beweisen zwei misslungene Versuche, dass es kein passendes Weight-Set gibt?

**Musterlösung:** Outputs variieren, aber ein Perceptron kann XOR nicht für
alle vier Fälle gleichzeitig darstellen. Zwei Fehlversuche allein beweisen das
nicht: Das Training könnte eine vorhandene Lösung verfehlt haben. Die
Geometrieaufgabe begründet die Architekturgrenze. Bei gerundet 0.50 die
Entscheidung über die genauere Anzeige am output-Neuron oder die farbige
Fehleranzeige prüfen.

?? System: Online stehen zwei unabhängig gespeicherte Tabellen und separate
Antwortfelder zur Verfügung.

Die Unmöglichkeit lässt sich auch ohne Training zeigen. Für
z = A × wA + B × wB + wBK gilt immer:

**z(00) + z(11) = z(01) + z(10).**

### Aufgabe 17

Bei der Schwelle 0.5 bedeutet Entscheidung 0 eine negative Summe z; Entscheidung
1 erfordert z grösser oder gleich 0. Welche Vorzeichen müssten die beiden Seiten
der Gleichung für XOR haben? Warum ist das ein Widerspruch?

**Musterlösung:** Für XOR müssten z(00) und z(11) negativ sein; ihre Summe wäre
negativ. z(01) und z(10) müssten mindestens 0 sein; ihre Summe wäre mindestens
0. Beide Summen sind aber immer gleich. Deshalb kann kein Weight-Set des
einzelnen Perceptrons XOR darstellen.

---

# 8. XOR mit einem Hidden Layer

**Ca. 15 Minuten**

### Aufgabe 18

Schliesse das Testfenster. Stelle **Layers** auf 3 und **Hidden layer size** auf
2. Die XOR-samples bleiben gleich. Ein hidden layer erzeugt Zwischenwerte, die
das output-Neuron auswertet.

Versuche, die weights selbst einzustellen: Die beiden hidden-Neuronen könnten
OR und NAND (NOT AND) ausführen, das output-Neuron könnte deren Ergebnisse wie
AND verbinden. Du darfst dazu über **edit or load weights via JSON** dieses Set
einsetzen: `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]`.

Alternativ kannst du trainieren: Stelle learning rate 0.3, momentum 0 und epochs
5000 ein, klicke **random weights** und **train**. Schliesse den Trainingsgraphen
mit **close** und prüfe mit **test with train data**. Falls das Training keine
Lösung findet, wiederhole es einmal oder verwende das vorgegebene Weight-Set.

Notiere für alle vier samples die Entscheidungen sowie die beiden hidden-Werte
und den output. Schliesse ein offenes Testfenster mit **close**, um die samples
in der network visualisation auszuwählen. Löst dein Netz die vier XOR-Fälle?
Hast du weights selbst eingestellt oder trainiert? Welche Zwischenwerte und
Verbindungen tragen zu den Entscheidungen bei? Was blieb gegenüber dem
Perceptron-Versuch gleich und was änderte sich?

**Beispiel – dein Ergebnis darf abweichen:** Ein mögliches erfolgreiches Netz
liefert Entscheidungen 0, 1, 1, 0. Beim vorgegebenen Set nähern die
hidden-Neuronen OR und NAND an; das output-Neuron verbindet sie wie AND.
Andere erfolgreiche Weight-Sets können andere Zwischenwerte verwenden:

| Fall | hidden 1 | hidden 2 | output | Entscheidung |
|---|---:|---:|---:|---:|
| 00 | 0.05 | 1.00 | 0.06 | 0 |
| 01 | 0.95 | 0.95 | 0.92 | 1 |
| 10 | 0.95 | 0.95 | 0.92 | 1 |
| 11 | 1.00 | 0.05 | 0.06 | 0 |

Inputs, targets und samples blieben gleich. Hinzu kamen zwei hidden-Neuronen
und ihre Verbindungen. Ein funktionierendes Set zeigt, dass diese Architektur
XOR darstellen kann, auch wenn ein Trainingsversuch keine Lösung findet.

**Merke:** Ein einzelnes Perceptron kann XOR nicht abbilden; ein Netz mit einem geeigneten hidden layer hingegen schon.

---

# 9. Abschluss

**Ca. 5 Minuten**

### Aufgabe 19

**a)** Wie wirken positives, negatives und null Gewicht? Welche Rolle spielen
Bias-Knoten und Sigmoidfunktion?

**Musterlösung:** Ein positives weight erhöht bei steigendem input die Summe,
ein negatives verringert sie; bei null gibt es keinen Einfluss. Der Bias-Knoten
verschiebt über sein weight die Summe, die Sigmoidfunktion bildet sie auf einen
output zwischen 0 und 1 ab.

**b)** Welche Aufgabe übernimmt das training bei grossen Netzen?

**Musterlösung:** Es verändert die weights anhand der Abweichung zwischen
output und target, um passende Vorhersagen zu erreichen.

**c)** Warum kann ein einzelnes Perceptron XOR nicht darstellen? Was ermöglicht
ein hidden layer?

**Musterlösung:** Die für XOR benötigten Vorzeichen widersprechen der Beziehung
z(00) + z(11) = z(01) + z(10). Ein hidden layer erzeugt zusätzliche
Zwischenwerte, die das output-Neuron gemeinsam auswerten kann.

?? System: Der Abschluss ist online als Lernkontrolle hervorgehoben. Die
Teilfragen haben eigene Antwortfelder und Musterlösungen.

---

# Optionale Vertiefung: XOR geometrisch verstehen

### Aufgabe 20

Zeichne auf Papier ein Koordinatensystem wie in der Abbildung. Trage 00, 01,
10 und 11 ein und markiere die beiden XOR-Klassen unterschiedlich. Kann eine
Gerade die beiden Klassen trennen?

![Leeres Koordinatensystem für A und B, jeweils bei 0 und 1 beschriftet.](img/xor-koordinaten.svg)

**Musterlösung:** Nein. Die Punkte jeder Klasse liegen sich diagonal
gegenüber; keine einzelne Gerade trennt beide Klassen vollständig.

### Aufgabe 21

Bei einem Perceptron ist die Grenze z = 0 eine Gerade, sofern die beiden
input-weights nicht beide null sind. Sind beide null, entscheidet das Netz für
alle inputs gleich. Warum kann kein einzelnes Perceptron XOR lösen?

**Musterlösung:** Die Entscheidungsschwelle 0.5 entspricht z = 0. Ein einzelnes
Perceptron kann damit nur linear trennen oder immer gleich entscheiden. XOR ist
nicht linear trennbar.

Ein hidden layer stellt dieselben inputs anders dar: Jedes sample erhält zwei
hidden-Werte. Diese bilden einen Punkt in einem neuen Koordinatensystem.
**PCA** (Principal Component Analysis) zeigt die Werte in neuen Richtungen:
PC1 beschreibt die Richtung mit der grössten Streuung, PC2 eine weitere dazu
senkrechte Richtung. Bei mehr als zwei hidden-Werten zeigt PCA 2D nur einen
Ausschnitt; hier hat der hidden layer genau zwei Werte.

### Aufgabe 22

Lade das Projekt **XOR** neu. Es hat zwei inputs, zwei hidden-Neuronen und einen
output. Setze unter **Weights** mit **edit or load weights via JSON** und
**set weights** das Set `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]` ein.

Öffne unter **Testing** die Ansicht **inspect hidden activations** und wähle
**hidden 1** und **PCA 2D**. Die Nummern entsprechen den samples in der
Data-Tabelle; die Füllfarbe kennzeichnet hier das target, nicht die Vorhersage.
Fahre für weitere Informationen über einen Punkt. Vergleiche die Ansicht mit
deiner Zeichnung der inputs.

Welche samples liegen aufeinander? Kannst du die beiden XOR-Klassen in dieser
Ansicht mit einer Geraden trennen? Was hat sich gegenüber dem Input-Raum
verändert und welche Aufgabe übernimmt nun das output-Neuron?

**Musterlösung:** Bei diesem Weight-Set liegen die samples 2 (01) und 3 (10)
aufeinander: Sie haben dieselben beiden hidden-Werte. Ihre Klasse 1 lässt sich
durch eine Gerade von den samples 1 (00) und 4 (11) mit Klasse 0 trennen. Der
hidden layer hat die inputs nichtlinear in eine neue Darstellung überführt;
das output-Neuron kann dort mit einer linearen Grenze entscheiden. Die
PCA-Achsen sind Kombinationen der hidden-Werte, nicht die einzelnen Neuronen.
Andere Weight-Sets können eine andere Anordnung erzeugen.

**Hinweis:** Überlappende Punkte und ihre Nummern können sich verdecken.
Vergleiche gegebenenfalls die hidden-Werte der samples einzeln in der network
visualisation. Die PCA-Ansicht wird für die Darstellung skaliert; achte auf die
Trennbarkeit, nicht auf den optischen Abstand.

?? System: Alle Vertiefungskapitel sind online als optional gekennzeichnet
und zählen nicht zum Fortschritt des Pflichtteils. Das Koordinatensystem ist
eine Vorlage für die Zeichnung auf Papier.

---

# Optionale Vertiefung: Fünf logische Funktionen in einem Netz

Digitale Computer verknüpfen Bits mit einfachen logischen Funktionen. Aus
Kombinationen von AND, OR und NOT lassen sich beliebige boolesche Funktionen
für endlich viele Eingaben zusammensetzen; Computer benötigen darüber hinaus
unter anderem Speicher und Steuerung. Unser Netz untersucht fünf einzelne
Funktionen, es ist kein vollständiger Computer.

Wir trainieren ein gemeinsames Netz mit zwei inputs, vier hidden-Neuronen und
fünf outputs. Jeder output soll eine eigene Funktion ausgeben: NOT A, NOT B,
AND, OR oder XOR.

| A | B | NOT A | NOT B | AND | OR | XOR |
|---|---|---|---|---|---|---|
| 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| 0 | 1 | 1 | 0 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 0 | 1 | 1 | 0 |

### Aufgabe 23

Lade das Projekt **XOR** neu. Stelle unter **Network architecture** die
**Hidden layer size** auf 4 und die **Output size** auf 5. Die **Layers**
bleiben auf 3. Die vier samples mit A und B bleiben erhalten.

Klicke **edit in table** und beschrifte über **label targets** die fünf
Target-Spalten in dieser Reihenfolge: NOT A, NOT B, AND, OR, XOR. Trage für
jedes sample alle fünf targets aus der Tabelle ein, auch die erste Spalte.
Kontrolliere, dass alle vier samples training samples sind, und bestätige mit
**set data**.

### Aufgabe 24

Stelle learning rate 0.3, momentum 0 und epochs 5000 ein. Klicke **random
weights** und **train**. Schliesse den Trainingsgraphen mit **close**. Wähle
nacheinander alle vier samples und lies die fünf outputs in der network
visualisation ab. Interpretiere jeden output einzeln: unter 0.5 = 0, ab 0.5 = 1.
Falls nicht alle Entscheidungen passen, trainiere weitere 5000 Epochen oder
starte einmal mit neuen Zufallsgewichten.

Welche Entscheidungen liefert dein Netz für die fünf Funktionen? Vergleiche
jede Spalte mit den targets.

**Musterlösung:** Ein erfolgreiches Training liefert für 00 die Entscheidungen
1, 1, 0, 0, 0; für 01: 1, 0, 0, 1, 1; für 10: 0, 1, 0, 1, 1; für 11: 0, 0,
1, 1, 0. Outputs und weights variieren; ein Trainingserfolg ist nicht
garantiert.

### Aufgabe 25

Betrachte unter **Weights** die zweite innere Liste: Sie enthält für jedes
output-Neuron eine eigene Zeile mit vier weights von hidden 1 bis hidden 4 und
zuletzt dem weight vom Bias-Knoten. Die erste Zeile gehört zu NOT A, die fünfte
zu XOR. Die Zahlen sind gerundet; du kannst auch in der Visualisierung über die
Verbindungen fahren.

Notiere die fünf weights für NOT A und XOR. Wähle dann sample 00 und lies die
vier hidden-Werte und den XOR-output in der network visualisation ab.

**a)** Vergleiche die Vorzeichen der Verbindungen zu NOT A und XOR. Was bedeutet
ein positives beziehungsweise negatives weight bei gleichem hidden-Wert?

**Musterlösung:** Werte und Vorzeichen hängen vom Training ab. Ein positiver
Beitrag erhöht die gewichtete Summe des betreffenden outputs, ein negativer
senkt sie. Die anderen hidden-Werte und das weight vom Bias-Knoten wirken
ebenfalls mit.

**b)** Berechne für sample 00 näherungsweise die gewichtete Summe des
XOR-outputs aus den vier hidden-Werten und den notierten XOR-weights; addiere
das weight vom Bias-Knoten. Lies den output im **Sigmoid-Schaubild** ab und
vergleiche mit der App. Liegt z ausserhalb des Bereichs −6 bis 6, verwende den
nächstgelegenen Randwert als Näherung.

**Musterlösung:** Für dein Netz gilt
z = h1 × w1 + h2 × w2 + h3 × w3 + h4 × w4 + 1 × wBK. Die Sigmoidfunktion bildet
z auf den XOR-output ab. Für z kleiner als −6 liegt der output noch näher bei 0,
für z grösser als 6 noch näher bei 1. Wegen gerundeter weights und hidden-Werte
sind kleine Abweichungen zur App möglich.

?? System: Online werden die Entscheidungen und die weights in Tabellen
festgehalten. Das Sigmoid-Schaubild ist auch hier als Overlay erreichbar.
Die Ergebnisse hängen vom Training ab und werden nicht auf feste Zahlen geprüft.
