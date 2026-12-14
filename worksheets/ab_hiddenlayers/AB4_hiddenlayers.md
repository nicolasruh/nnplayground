# AB4_hiddenlayers · Wozu braucht ein Netz Hidden Layers?

## Die Grenzen eines Perceptrons experimentell untersuchen

- **Arbeitsstand:** Erste lokale Online-Version; noch nicht im Unterricht erprobt
- **Dauer:** ca. 45 Minuten Pflichtteil plus optionale Vertiefungen
- **Niveau:** 11./12. Klasse
- **Fokus:** experimentieren · vergleichen · Grenzen erklären

?? System: Diese eigenständige Inhaltsfassung enthält Musterlösungen und
Hinweise zur Online-Umsetzung. `?? System:` kennzeichnet solche Hinweise.
Kleine Änderungen können direkt vorgenommen, grössere Vorschläge und
Anmerkungen mit `?? KOC:` markiert werden; siehe `prozess_ueberarbeitung.md`.
Zeiten sind Richtwerte.

**Leitfrage:** Warum lässt sich eine Aufgabe mit einem einzelnen Neuron lösen,
eine andere aber erst mit einer geeigneten zusätzlichen Schicht?

## Das kannst du nach diesem Arbeitsblatt

1. Trainingsergebnisse eines Perceptrons für zwei einfache Aufgaben vergleichen.
2. Zwischen Schwierigkeiten beim Training und einer Architekturgrenze unterscheiden.
3. Beschreiben, wie ein hidden layer zusätzliche Zwischenergebnisse ermöglicht.
4. Ein XOR-Netz mit hidden layer testen und seine Zwischenschritte untersuchen.

## Startklar

Öffne die [NNPlayground-App](https://nicolasruh.github.io/nnplayground/).
Ein anderes Arbeitsblatt ist nicht vorausgesetzt. Arbeite nach Möglichkeit zu
zweit; wechselt euch beim Bedienen und Protokollieren ab.

Ein **sample** ist hier ein Beispiel mit zwei inputs A und B und einem
gewünschten Ergebnis (**target**). Das Netz berechnet einen **output** zwischen
0 und 1. Wir interpretieren einen output unter 0.5 als Entscheidung 0 und
einen output ab 0.5 als Entscheidung 1.

Beim **training** werden die weights verändert, damit die outputs zu den
targets passen. Die **network architecture** bestimmt dagegen, welche
Schichten und Verbindungen das Netz überhaupt besitzt.

Nach einem Training schliesst du den Trainingsgraphen mit **close**, bevor du
unter **Testing** die Ergebnisse prüfst. Auch das Ergebnisfenster schliesst du
mit **close**, bevor du weiterarbeitest.

---

# 1. Eine einfache Aufgabe: AND

**Ca. 8 Minuten**

### Aufgabe 1

Wähle unter **Projects** das Projekt **perceptron**. Es hat zwei input-Neuronen
und ein output-Neuron, aber keinen hidden layer: ein einfaches Perceptron.
In der Data-Tabelle stehen vier samples. Die targets beschreiben **AND**:
Nur wenn A und B beide 1 sind, ist das target 1.

| Sample | A = i1 | B = i2 | AND target |
|---|---:|---:|---:|
| 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 0 |
| 3 | 1 | 0 | 0 |
| 4 | 1 | 1 | 1 |

Setze über **Weights → edit or load weights via JSON** alle weights auf null:
`[[[0, 0, 0]]]`. Bestätige mit **set weights**. Das letzte weight gehört zur
Verbindung vom Bias-Knoten, dessen Wert immer 1 ist.

### Aufgabe 2

Stelle **learning rate** auf `0.3`, **momentum** auf `0` und **epochs** auf
`1000`. Alle vier samples müssen in der Spalte **train?** markiert sein.
Klicke **train** und teste anschliessend mit **test with train data**.

Notiere für alle vier Fälle output und Entscheidung. Hat das Netz AND
gelernt – bezogen auf diese vier möglichen Kombinationen?

**Musterlösung:** In einem typischen Durchlauf liegen die outputs ungefähr bei
0.00, 0.11, 0.11 und 0.87. Die Entscheidungen sind 0, 0, 0 und 1 und passen
damit zu allen vier AND-Fällen. Die genauen Zahlen können wegen der
Trainingsreihenfolge leicht variieren.

?? System: Online stehen eine Tabelle und ein Erklärungsfeld zur Verfügung.
Die Beispielwerte sind als variabel gekennzeichnet und werden nicht
automatisch geprüft.

---

# 2. Dieselbe Architektur für XOR

**Ca. 12 Minuten**

**XOR** bedeutet «entweder A oder B»: Das gewünschte Ergebnis ist 1, wenn
genau einer der beiden inputs 1 ist.

| A | B | AND target | XOR target |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 |
| 1 | 1 | 1 | 0 |

### Aufgabe 3

Lade unter **Projects** das Projekt **XOR**. Es enthält bereits die vier
XOR-targets. Reduziere unter **Network architecture** die Zahl der **Layers**
von 3 auf 2. Kontrolliere: Zwei inputs führen ohne hidden layer zu einem
output-Neuron; alle vier samples sind training samples.

?? System: Der Projektwechsel stellt sicher, dass Daten und targets zu XOR
passen. Die Schülerinnen und Schüler müssen keine Targets aus einem anderen
Arbeitsblatt übernehmen.

### Aufgabe 4

Stelle **learning rate = 0.3**, **momentum = 0** und **epochs = 3000** ein.
Klicke **random weights**, dann **train** und anschliessend
**test with train data**. Notiere für jeden Fall output, target und
Entscheidung.

Setze die weights mit **random weights** erneut zurück und wiederhole den
Versuch noch einmal. Begrenze dich auf diese beiden Durchläufe. Gibt es einen
Durchlauf, der alle vier XOR-Fälle gleichzeitig richtig entscheidet?

**Musterlösung:** Nein. Die konkreten outputs können zwischen den Durchläufen
variieren, aber ein einzelnes Perceptron kann die vier XOR-Fälle nicht alle
gleichzeitig korrekt klassifizieren. Häufig liegen outputs nahe bei 0.5.
Die Darstellung ist gerundet: Liegt ein angezeigter output bei 0.50, prüfe die
Entscheidung anhand der farbigen Fehleranzeige oder fahre in der network
visualisation über das output-Neuron, um einen genaueren Wert zu sehen.

?? System: Trainingsdaten und targets bleiben bei beiden Durchläufen gleich;
nur die Startgewichte und die zufällige Reihenfolge können variieren. Keine
konkreten outputs als einzig mögliche Lösung verlangen. Online gibt es für
jeden Durchlauf eine eigene Tabelle.

### Aufgabe 5

Ein Mitschüler sagt: «Nach zwei Fehlversuchen ist bewiesen, dass XOR
unmöglich ist.» Stimmst du zu? Was zeigen eure Experimente sicher, und welche
Erklärung könnte es für das Scheitern geben?

**Musterlösung:** Zwei Fehlversuche allein beweisen keine Unmöglichkeit. Sie
zeigen, dass diese Trainingsversuche keine passende Lösung gefunden haben.
Grundsätzlich könnte ein Scheitern am Training oder an der Architektur
liegen. Für XOR gilt tatsächlich eine Architekturgrenze des einzelnen
Perceptrons; eine Begründung dafür bietet die optionale Vertiefung.

---

# 3. Eine Schicht hinzufügen

**Ca. 12 Minuten**

Ein **hidden layer** liegt zwischen input und output. Seine Neuronen erzeugen
Zwischenergebnisse aus denselben inputs. Das output-Neuron kann diese
Zwischenergebnisse anschliessend gemeinsam auswerten.

### Aufgabe 6

Erhöhe unter **Network architecture** die Zahl der **Layers** wieder auf 3.
Stelle die **Hidden layer size** auf 2. Die inputs und die XOR-targets bleiben
unverändert. Kontrolliere die Architektur: 2 inputs → 2 hidden-Neuronen →
1 output-Neuron.

Stelle **learning rate = 0.3**, **momentum = 0** und **epochs = 5000** ein.
Klicke **random weights**, **train** und danach **test with train data**.
Notiere die vier outputs und Entscheidungen.

Gelingt XOR jetzt für alle vier Fälle? Falls nicht, wiederhole das Training
einmal mit neuen Zufallsgewichten.

?? System: Online stehen eine Tabelle für die vier Fälle und ein separates
Fazitfeld zur Verfügung.

**Musterlösung:** Mit dieser Architektur *können* alle vier XOR-Fälle richtig
entschieden werden. Ein möglicher erfolgreicher Durchlauf ergibt beispielsweise
outputs nahe bei 0, 1, 1 und 0. Das Training findet aber nicht bei jedem
Startgewicht eine solche Lösung; ein misslungener Durchlauf widerlegt die
Möglichkeit nicht.

### Aufgabe 7

Auch wenn dein Training XOR noch nicht gelöst hat, kannst du eine passende
Lösung untersuchen: Gib über **edit or load weights via JSON** das folgende
Weight-Set ein und bestätige mit **set weights**:

```json
[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]
```

Wähle nacheinander die vier samples. Lies in der network visualisation die
beiden hidden-Aktivierungen und den output ab. Welche Entscheidungen entstehen?

| A | B | hidden 1 | hidden 2 | output | Entscheidung |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | | | | |
| 0 | 1 | | | | |
| 1 | 0 | | | | |
| 1 | 1 | | | | |

**Musterlösung:** Ungefähr ergeben sich:

| A | B | hidden 1 | hidden 2 | output | Entscheidung |
|---:|---:|---:|---:|---:|---:|
| 0 | 0 | 0.05 | 1.00 | 0.06 | 0 |
| 0 | 1 | 0.95 | 0.95 | 0.92 | 1 |
| 1 | 0 | 0.95 | 0.95 | 0.92 | 1 |
| 1 | 1 | 1.00 | 0.05 | 0.06 | 0 |

Alle vier Entscheidungen stimmen mit XOR überein. Werte sind gerundet.

?? System: Dieses feste Set ist eine überprüfbare Ausweichlösung, kein
versprochenes Ergebnis des zufälligen Trainings. Die Antwort wird online selbst
eingeschätzt; gerundete Werte werden nicht automatisch geprüft.

---

# 4. Was leisten die Zwischenwerte?

**Ca. 8 Minuten**

### Aufgabe 8

Betrachte die beiden hidden-Neuronen in der Tabelle aus Aufgabe 7. Werte über
0.5 bezeichnen wir hier als «aktiv».

**a)** Wann ist hidden 1 aktiv? Wann ist hidden 2 aktiv?

**Musterlösung:** Hidden 1 ist aktiv, sobald mindestens ein input 1 ist
(entspricht OR). Hidden 2 ist aktiv, ausser wenn beide inputs 1 sind
(entspricht NAND, also NOT AND).

**b)** Bei welchen Fällen sind beide hidden-Neuronen aktiv? Wie passt das zum
output?

**Musterlösung:** Bei 01 und 10 sind beide aktiv. Genau dort ist auch der
output hoch: Das output-Neuron verbindet die beiden Zwischenergebnisse hier
ungefähr wie AND. Die Neuronen liefern dabei stetige Werte, nicht exakt 0 und 1.

### Aufgabe 9

Vergleiche die beiden Architekturen: Was wurde verändert, was ist gleich
geblieben? Warum zeigt das feste Weight-Set mehr als nur einen erfolgreichen
Trainingsversuch?

**Musterlösung:** Die zwei inputs, das XOR-target und die vier Beispiele
blieben gleich; hinzugekommen sind zwei hidden-Neuronen und ihre Verbindungen.
Das feste Weight-Set zeigt durch direktes Überprüfen aller vier Fälle, dass
diese Architektur XOR darstellen kann – unabhängig davon, ob ein bestimmter
Trainingsversuch die Gewichte selbst findet.

**Merke:** Ein hidden layer ermöglicht zusätzliche Zwischenergebnisse. Ob eine
Aufgabe lösbar ist, hängt von der Architektur ab; ob ein Training eine mögliche
Lösung findet, zusätzlich von Training und Startgewichten.

---

# 5. Abschluss

**Ca. 5 Minuten**

### Aufgabe 10

Beantworte kurz:

**a)** Warum beweisen einige misslungene Trainingsversuche allein noch keine
Architekturgrenze?

**Musterlösung:** Vielleicht wurde eine vorhandene Lösung bei diesen
Startgewichten oder Trainingseinstellungen nicht gefunden. Aus wenigen
Versuchen kann man nicht schliessen, dass es überhaupt keine passenden weights
gibt.

**b)** Was unterscheidet die XOR-Aufgabe mit einem Perceptron von der mit zwei
hidden-Neuronen?

**Musterlösung:** Ein einzelnes Perceptron kann XOR nicht korrekt darstellen.
Eine geeignete Schicht mit zwei hidden-Neuronen ermöglicht die Darstellung,
wie das getestete Weight-Set zeigt. Erfolgreiches Training ist damit aber nicht
automatisch garantiert.

---

# Optionale Vertiefung: XOR geometrisch verstehen

### Zusatzaufgabe 1

Zeichne ein Koordinatensystem: A auf der waagrechten, B auf der senkrechten
Achse. Trage die vier Punkte 00, 01, 10 und 11 ein. Markiere die XOR-Fälle
mit target 1 in einer Farbe und die mit target 0 in einer anderen.

![Leeres Koordinatensystem mit A auf der waagrechten und B auf der senkrechten Achse; beide Achsen sind bei 0 und 1 beschriftet.](img/xor-koordinaten.svg)

Versuche, die beiden Klassen mit einer einzigen geraden Linie zu trennen.
Wieso gelingt das nicht?

**Musterlösung:** Die beiden Punkte jeder Klasse liegen sich diagonal gegenüber.
Keine einzige Gerade kann die beiden XOR-Klassen vollständig trennen.

### Zusatzaufgabe 2

Ein Perceptron berechnet vor der Sigmoidfunktion eine gewichtete Summe
`z = A × wA + B × wB + wBK`. Der Bias-Knoten hat den festen Wert 1.
Wenn wA und wB nicht beide 0 sind, ist die Grenze `z = 0` im
A-B-Koordinatensystem eine Gerade; auf einer Seite entscheidet das Neuron 0,
auf der anderen 1. Sind beide weights 0, entscheidet es für alle inputs gleich.

Verbinde diese Beobachtung mit Zusatzaufgabe 1. Warum kann kein Weight-Set
eines einzelnen Perceptrons XOR lösen?

**Musterlösung:** Bei der Entscheidungsschwelle 0.5 braucht ein einzelnes
Perceptron eine lineare Trennung der Klassen. XOR ist nicht linear trennbar;
deshalb kann kein Weight-Set für diese Architektur alle vier Fälle korrekt
entscheiden.

?? System: Die Online-Version zeigt ein leeres Koordinatensystem als Vorlage
für die Zeichnung auf Papier. Die geometrische Herleitung ist bewusst optional
und keine Voraussetzung für den Pflichtteil.
