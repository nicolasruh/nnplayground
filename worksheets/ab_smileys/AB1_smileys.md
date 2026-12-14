# AB1_smileys · Erkennt ein Netz ein Lächeln?

## Erstkontakt mit NNPlayground und dem Projekt «smileys»

- **Zeit:** ca. 90 min
- **Niveau:** 11./12. Klasse
- **Fokus:** beobachten · testen · trainieren

?? System: Ausgangspunkt ist die aktuelle Online-Version samt Musterlösungen und Prüfkriterien. `?? System:` beschreibt Besonderheiten der Umsetzung. Kleine Änderungen können direkt vorgenommen werden; grössere Vorschläge und Anmerkungen mit `?? KOC:` kennzeichnen. Alles gilt zunächst als Vorschlag. Näheres in der Anleitung `prozess_ueberarbeitung.md`.

?? System: Die Online-Version bietet Glossar-Popover, Speicherung im Browser und Export über «Meine Daten». Musterlösungen erscheinen nach einer Eingabe und ermöglichen eine Selbsteinschätzung; einige enthalten zusätzlich eine Checkliste. Aufgaben ohne Fragen haben einen Erledigt-Haken. Aufgaben- und Abbildungsnummern werden automatisch vergeben.

?? System: Abbildungen und Screenshots lassen sich online vergrössern. Frühere
Screenshots werden bei späteren Fragen teilweise als Vergleich angezeigt;
Bilder aus derselben Aufgabe oder der unmittelbar vorherigen Teilfrage werden
nicht nochmals eingeblendet. Fehlt ein Screenshot, erscheint ein Platzhalter.
Ein Stern (★) kennzeichnet eine anspruchsvolle Frage.

**Leitfrage:** Wie lernt ein neuronales Netz Smileys zu beurteilen – und wie setzt man ein solches Projekt in der NNPlayground-App um?

## Das kannst du nach diesem Arbeitsblatt

1. Training samples und test samples unterscheiden.
2. Ein Bild als 40 × 40 input-Werte zwischen 0 und 1 beschreiben.
3. Input, hidden layer, output / prediction, target, error und weights in der network visualisation zuordnen.
4. Zeigen, dass training die Gewichte (weights) und damit die Vorhersagen (predictions) verändert.
5. Erklären, wieso gute Performance mit den training samples noch nicht bedeutet, dass das Netz die eigentliche Aufgabe gelernt hat.

## Startklar

Öffne die App: [https://nicolasruh.github.io/nnplayground/](https://nicolasruh.github.io/nnplayground/)

Arbeite ggf. zu zweit: Eine Person bedient, die andere protokolliert. Wechselt ab und zu die Rollen.

?? System: Die Online-Version enthält Felder für Name und optional Partner/in.

### So arbeitest du mit diesem Arbeitsblatt

- Lass die App und dieses Blatt nebeneinander offen (zwei Fenster oder zwei Hälften des Bildschirms).

- Alles, was du im Arbeitsblatt eingibst, wird automatisch in deinem Browser gespeichert. Mit «Meine Daten» oben rechts kannst du es als Datei sichern.

- Screenshots: In der App gibt es bei den Ergebnissen den Knopf «copy to clipboard». Klicke danach in das passende Feld und dann auf «Aus Zwischenablage einfügen» (der Browser fragt beim ersten Mal nach Erlaubnis). Alternativ kannst du in einem Feld Strg/Cmd + V drücken. Bilddateien lassen sich auch hineinziehen oder über «Datei wählen» laden. Jedes Feld nimmt genau einen Screenshot auf.

- Die Musterlösung erscheint, sobald du eine eigene Antwort eingegeben hast. Vergleiche dann ehrlich und schätze dich selbst ein.

- Unterstrichene Fachbegriffe kannst du anklicken: Du siehst eine kurze Erklärung und den passenden Abschnitt aus dem Infotext der App.

## Sechs Begriffe für heute

| Begriff in der App | Arbeitsdefinition |
| --- | --- |
| sample | ein Beispiel aus input-Werten und einem target |
| input | Werte, die in das Netz hineingehen; hier 1600 Pixelwerte |
| target | gewünschter Sollwert (target) eines Beispiels |
| output / prediction | aktuelle Vorhersage (prediction) des Netzes zwischen 0 und 1 |
| weights | Zahlen an den Verbindungen; sie bestimmen die Weitergabe von Aktivierungen (activations) im Netz |
| training / testing | weights verändern / predictions nur auswerten |

---

# 1. Projekt laden und Oberfläche lesen

**Ca. 10–15 min**

### Aufgabe 1

Wähle unter **Projects** das Projekt «smileys». Die Auswahl lädt das Projekt direkt.

### Aufgabe 2

Warte, bis network architecture, weights und data gefüllt sind. Das Laden des Projekts kann bei vielen data-Einträgen oder weights kurz dauern.

### Aufgabe 3

Orientiere dich in der Oberfläche der App und finde die sechs Bereiche: projects · network architecture · weights · data · training/testing · network visualisation

![Ausschnitt der App mit den Bereichen Projects, Network architecture, Weights und Data (Tabelle mit Smiley-Samples).](img/abb1-bereiche.png)

**Abb. 1:** Bereiche für network architecture, weights und data nach dem Laden von «smileys».

**a)** Welche Netzwerkarchitektur (network architecture) hat das geladene Netz?

*Antwortfeld: Layer sizes; input / hidden / output:*

?? System: Zahlenprüfung in der vorgegebenen Reihenfolge. Hinweis bei Fehlern: «Schau im Bereich network architecture nach: Input size, Hidden layer size, Output size.»

**Musterlösung:** Das Netz besitzt 1600 input-Neuronen, 11 Neuronen im hidden layer und 1 output-Neuron. Zusätzlich gibt es nach der input- und der hidden-Schicht je einen Bias-Knoten. In der Anzeige steht daher: 1600 + 1 / 11 + 1 / 1.

**b)** Wie viele Gewichte (weights) hat dieses Netz?

*Antwortfeld: Anzahl Gewichte (inkl. Rechnung):*

?? System: Zahlenprüfung. Hinweis bei Fehlern: «Jedes Neuron hat ein weight zu jedem Neuron der vorigen Schicht, dazu eines vom Bias-Knoten. Rechne beide Schichtübergänge und addiere.»

**Musterlösung:** Zwischen input layer und hidden layer liegen (1600 + 1) × 11 = 17 611 weights.

Zwischen hidden layer und output liegen (11 + 1) × 1 = 12 weights.

Insgesamt sind es 17 623 weights.

**c)** Zähle in der data-Tabelle:

*Antwortfeld: Samples total / training samples / test samples:*

?? System: Zahlenprüfung in der vorgegebenen Reihenfolge. Hinweis bei Fehlern: «Training samples erkennst du am Häkchen in der Spalte «train?».»

**Musterlösung:** Die data-Tabelle enthält 11 samples: 6 training samples und 5 test samples.

**d)** Die target-Spalte ist überschrieben mit «happy?»: Was könnten die Werte 1 und 0 bedeuten?

**Musterlösung:** Der target-Wert 1 steht für ein glückliches Gesicht, der target-Wert 0 für ein nicht glückliches beziehungsweise trauriges Gesicht.

**Merke:** Die Netzwerkarchitektur legt die Form des Netzes und damit die Anzahl der weights fest. Die konkreten Zahlen für die aktuellen Gewichtungen stehen im Textfeld unter weights.

---

# 2. Beispiele sind Pixelwerte

**Ca. 10 min**

Ein Smiley wirkt wie ein Bild. Für das Netz ist er jedoch eine Matrix aus Zahlen: 40 × 40 = 1600 input-Werte. In dieser Darstellung gilt 0 = schwarz, 1 = weiss; Graustufen liegen dazwischen.

Diese Zahlen bilden die inputs der verschiedenen Beispiele (samples) und werden in der Tabelle unter data angezeigt. Du kannst sie hier sogar ändern (**edit in table**), das ist aber bei so vielen Zahlen sehr unübersichtlich. Daher gibt es noch einen weiteren Modus: Mit **edit visually** (oder einem Klick auf das Auge-Symbol oder ein kleines Smiley) kannst du die Zahlen als Pixel darstellen und auch verändern.

![Visueller Dateneditor mit Pixel-Zeichenfläche (input), Zielwert (target) und der Liste der samples samt Kennzeichnung «train sample?».](img/abb2-editor.png)

**Abb. 2:** Visueller Dateneditor: input-Bild, target und Kennzeichnung als training sample.

### Aufgabe 4

Experimentiere ein bisschen mit den Möglichkeiten zur Anpassung von Daten. Finde heraus:

**a)** Welchen Wert hat der 20. input im ersten sample?

?? System: Zahlenprüfung. Hinweis bei Fehlern: «Öffne das erste sample in edit in table und suche die Spalte i20.»

**Musterlösung:** Der 20. input-Wert des ersten samples ist 0.

**b)** Wie macht man das Pixel ganz oben links schwarz?

**Musterlösung:** Man setzt den input-Wert i1 auf 0. Dadurch wird das Pixel oben links schwarz.

**c)** Wie macht man im zweiten sample das letzte Pixel in der obersten Zeile grau?

**Musterlösung:** Man setzt i40 ungefähr auf 0.5. Dadurch erscheint das letzte Pixel der obersten Zeile grau.

**d)** Erkläre in einem Satz: Warum braucht das Netz für ein 40 × 40-Bild genau 1600 inputs?

**Musterlösung:** Das Bild besitzt 40 × 40 = 1600 Pixel. Jedes Pixel wird durch genau einen Zahlenwert beschrieben und liefert deshalb genau einen input-Wert.

**Darauf kommt es an:**

- Jedes Pixel entspricht genau einem Zahlenwert.
- 40 × 40 = 1600 Pixel, also 1600 input-Werte.

### Aufgabe 5

Erstelle ein neues sample. Zeichne ein glückliches Gesicht und lege dementsprechend als target den Wert 1 fest (**train sample?** nicht anklicken). Speichere mit **set data**.

Klicke in der Datentabelle auf das neue sample – wie beurteilt das Netz das neue Beispiel?

*Antwortfeld: Interpretiere den output in der network visualisation:*

**Beispiel – dein Ergebnis darf abweichen:** Mögliche Beobachtung: Der output beträgt etwa 0.28. Das Netz beurteilt den selbst gezeichneten Smiley damit eher als nicht glücklich. Bei einer anderen Zeichnung kann der output deutlich abweichen.

**Merke:** **target** und **output** sind nicht dasselbe: target ist der vorgegebene Sollwert; output ist die aktuelle Antwort (= prediction) des Netzes. Mit **train sample?** bestimmt man, ob das entsprechende Beispiel für das training des Netzes benutzt wird oder nur für zusätzliche Tests.

---

# 3. Samples durch das Netz schicken

**Ca. 15 min**

Im Folgenden wollen wir wieder mit den unveränderten Daten arbeiten. Nimm also die Änderungen in data zurück oder lade das «smileys»-Projekt noch einmal neu.

Also: inputs sind Zahlen, targets sind Zahlen, weights auch – wie passt das alles zusammen? Genau das zeigt der Bereich network visualisation:

![Netzwerkvisualisierung des 1600–11–1-Netzes: input-Neuronen links (nur die ersten fünf gezeigt), hidden layer, output-Neuron «happy?», dazu target und error.](img/abb3-visualisierung.png)

**Abb. 3:** Netzwerkvisualisierung (network visualisation) des 1600–11–1-Netzes für ein ausgewähltes sample.

Mit einem Klick in die Datentabelle legst du fest, welches sample gerade in der network visualisation dargestellt wird. Die input-Werte werden in die Eingangsschicht (input layer) kopiert, dann per Multiplikation mit den Gewichten (weights) an die Zwischenschicht (hidden layer) weitergegeben und von dort über weitere weights in einen output umgewandelt. Blaue Linien sind positive, rote negative weights; dünnere Striche stehen für kleinere Werte. Bei grossen Netzen werden nicht alle Werte gezeigt. Einzelheiten siehst du per Tooltip.

Ein solcher Vorwärtsdurchlauf heisst forward propagation. Den resultierenden output (prediction) kann man mit dem Sollwert (target) vergleichen. Die Differenz **output − target = error** soll beim training möglichst nahe bei 0 liegen.

**Begriffe bezogen auf die Visualisierung (network visualisation)**

| Element | So liest du es heute |
| --- | --- |
| input | 1600 Pixelneuronen, nur die ersten 5 werden ganz gezeigt; Punkte stehen für ausgelassene inputs |
| hidden1 | 11 Neuronen der (einzigen) Zwischenschicht (hidden layer); stärkere blaue Füllung = höhere Aktivierung (activation), s. numerischer Wert (Tooltip) |
| output happy? | Vorhersage (prediction) zwischen 0 und 1 |
| blaue / rote Linien | positive / negative weights; die Dicke zeigt grob die Stärke, s. numerischer Wert (Tooltip) |
| target / error | Sollwert (target) / Abweichung zwischen output und target: output − target |

### Aufgabe 6

Klicke in data auf ein sample. Dadurch läuft die forward propagation: input-Werte werden Schicht für Schicht bis zum output weitergegeben.

Was ändert sich beim Wechsel des samples? Was bleibt unverändert?

**Musterlösung:** Beim Wechsel des samples ändern sich die input-Werte, die Aktivierungen im hidden layer, der output sowie target und error. Unverändert bleiben die Netzwerkarchitektur und die weights, weil beim testing keine Gewichte angepasst werden.

**Darauf kommt es an:**

- Verändert: input-Werte, activations, output, target, error.
- Unverändert: Architektur und weights.
- Begründung: Beim Durchschicken eines samples wird nichts gelernt.

### Aufgabe 7

Klicke nacheinander auf die Zeilen 1, 6 und 11 der data-Tabelle. Auf diese Weise kannst du überprüfen, wie gut das aktuell geladene Netz funktioniert (performance). Trage ein:

| sample no | output | target | error |
| --- | --- | --- | --- |
| 1 |  |  |  |
| 6 |  |  |  |
| 11 |  |  |  |

?? System: Tabellenprüfung: output zwischen 0 und 1, error = output − target und erwartete Werte mit Toleranz 0.02.

**Musterlösung:** Für das geladene, vortrainierte Projekt ergeben sich die folgenden Werte (error = output − target):

| sample no | output | target | error |
| --- | --- | --- | --- |
| 1 | 0.99 | 1 | −0.01 |
| 6 | 0.02 | 0 | 0.02 |
| 11 | 0.14 | 0.5 | −0.36 |

### Aufgabe 8

Du kannst das aktuell verarbeitete sample auch live anpassen. Wähle ein glückliches Smiley in der Datentabelle, klicke dann auf das Auge in der linken Spalte der network visualisation. Was geschieht, wenn dieser Input durch das Netz geschickt wird, siehst du in der visualisation - auch, wenn du jetzt "live" Pixel veränderst.

![Dialog «set input visually» mit einem gezeichneten glücklichen Smiley im 40×40-Pixelraster.](img/abb4-live-eingabe.png)

**Abb. 4:** Live-Eingabe für einen eigenen 40 × 40-Smiley.

**a)** Wie beurteilt das Netz das gewählte sample?

*Antwortfeld: output:*

**Beispiel – dein Ergebnis darf abweichen:** Beispiel mit sample 3: Der output liegt bei 0.99. Das Netz beurteilt diesen Smiley daher mit hoher Sicherheit als glücklich.

**b)** Ändere die Pixel des glücklichen Smileys, bis das Netz es für unglücklich hält.

?? System: Screenshot-Feld «Live-Test: veränderter Smiley».

*Antwortfeld: resultierender output:*

**Beispiel – dein Ergebnis darf abweichen:** Diese mögliche Veränderung senkt den output auf 0.26. Andere Zeichnungen können zu anderen Werten führen; der Screenshot zeigt nur ein Beispiel.

![Live-Eingabe mit einem veränderten, traurigen Smiley.](img/l-live-ungluecklich.png)

**c)** Wieso führen diese neuen Pixel jetzt zu einem sehr kleinen output?

*Antwortfeld: Ggf. vermuten, formuliere vorsichtig:*

**Musterlösung:** Durch die veränderten Pixel ändern sich mehrere input-Werte. Diese werden mit den gelernten weights gewichtet und erzeugen dadurch andere Aktivierungen im hidden layer. In diesem Beispiel fehlen Merkmale, die das Netz mit einem glücklichen Gesicht verbindet, oder es kommen Merkmale hinzu, die den output senken. Entscheidend ist also nicht nur die Anzahl schwarzer Pixel, sondern auch ihre Position und Gewichtung.

**Darauf kommt es an:**

- Andere Pixel bedeuten andere input-Werte.
- Die input-Werte werden mit den (gleichen, gelernten) weights verrechnet, das ergibt andere activations.
- Position und Gewichtung der Pixel zählen, nicht nur deren Anzahl.

---

# 4. Training

**Ca. 10 min**

Das zu Beginn geladene Smileys-Projekt war bereits trainiert, so erklärt sich seine oft korrekte Beurteilung der Pixelwerte (performance, s. Aufgabe 7). Jetzt wollen wir von vorn beginnen:

### Aufgabe 9

Klicke im Bereich weights auf **random weights**. Du kannst stattdessen auch den roten Knopf **Reset** verwenden. Beides ersetzt den gesamten Satz von weights durch neue Zufallswerte.

### Aufgabe 10

Wähle wieder einzelne samples in der Tabelle und notiere die Ergebnisse:

| sample no | output | target | error |
| --- | --- | --- | --- |
| 1 |  |  |  |
| 6 |  |  |  |
| 11 |  |  |  |

?? System: Tabellenprüfung: output zwischen 0 und 1, error = output − target und erwartete Werte mit Toleranz 0.02.

**Beispiel – dein Ergebnis darf abweichen:** Ein möglicher Durchlauf nach random weights liefert die folgenden Werte. Wegen der Zufallsgewichte sind andere Resultate ebenso korrekt:

| sample no | output | target | error |
| --- | --- | --- | --- |
| 1 | 0.30 | 1 | −0.70 |
| 6 | 0.31 | 0 | 0.31 |
| 11 | 0.27 | 0.5 | −0.23 |

### Aufgabe 11

Vergleiche output und error mit vorhin (Aufgabe 7).

Beschreibe die Unterschiede und versuche dich an einer Erklärung: Was hat sich (als einziges) geändert, und wie erklärt das die neue, deutlich schlechtere performance?

**Musterlösung:** Die inputs und targets sind gleich geblieben. Geändert wurden nur die zufälligen weights. Dadurch entstehen andere Aktivierungen, outputs und errors; die performance ist deutlich schlechter, weil die neuen weights noch nicht an den Beispielen trainiert wurden.

**Darauf kommt es an:**

- Beschreibt den Unterschied bei output und error mit Zahlen.
- Nennt als einzige Änderung die weights (inputs und targets blieben gleich).
- Begründet: Die neuen weights sind noch nicht auf die samples abgestimmt.

**Merke:** Was du jetzt gerade siehst, ist die performance eines noch nicht trainierten Netzwerks (das zu Beginn geladene Projekt enthielt bereits trainierte weights).

Jetzt wollen wir die performance wieder verbessern, dafür muss das Netz trainiert werden.

Training bedeutet, dass ein sample durch das Netz geschickt wird (forward propagation) und dann rückwärts (backpropagation) berechnet wird, welche weights wie angepasst werden müssen, damit der error kleiner wird. Während des Trainings ändern sich also die weights, was den output beeinflusst.

### Aufgabe 12

Wähle sample 1 und klicke wiederholt auf **train current sample**. Beobachte den output.

**a)** Wie oft musst du klicken, bis der output grösser wird als 0.85?

*Antwortfeld: Anzahl Klicks:*

**Beispiel – dein Ergebnis darf abweichen:** In meinem Beispiel waren 24 Klicks nötig, bis der output über 0.85 lag. Die genaue Anzahl hängt von den zufälligen Startgewichten ab.

**b)** Wähle jetzt sample 6 (target = 0). Wie hat sich dessen output verändert (vergleiche Aufgabe 10)?

**Beispiel – dein Ergebnis darf abweichen:** Der output von sample 6 stieg in meinem Beispiel von ungefähr 0.31 auf 0.85, obwohl sein target 0 ist. Das Training mit sample 1 hat gemeinsame weights in Richtung eines höheren outputs verändert und dadurch die Vorhersage für sample 6 verschlechtert.

**Merke:** Wie du siehst, kann training mit einem Beispiel die performance anderer Beispiele verschlechtern. Daher trainiert man neuronale Netze mit vielen samples in variierender Reihenfolge.

Eine Epoche (epoch) ist die einmalige Präsentation aller training samples, in zufälliger Reihenfolge.

### Aufgabe 13

Ausprobieren: Wie oft musst du auf **train 1 epoch** klicken, bis der error für sample 1 UND sample 6 kleiner ist als ±0.15? Wird der error in jeder Epoche, für jedes sample kleiner?

**Beispiel – dein Ergebnis darf abweichen:** Mögliches Ergebnis: In meinem Beispiel wurde in der ersten epoch der error von sample 1 zunächst sogar grösser. Nach 41 Epochen lagen die outputs bei ungefähr 0.86 für sample 1 und 0.15 für sample 6. Die Zahlen variieren. Der error eines einzelnen samples muss nicht in jeder epoch sinken, weil Gewichtsänderungen zugunsten anderer samples dieses Ergebnis vorübergehend verschlechtern können.

---

# 5. Performance beurteilen: error (loss, cost)

**Ca. 15 min**

Die (sich ändernde) performance des Netzes lässt sich auch systematischer evaluieren: Im Bereich testing kannst du alle training samples durch das Netz schicken und die Resultate anzeigen:

![Fenster «testing results» mit den sechs training samples: output als Balken, target und error je sample, oben die Performance (cost).](img/abb5-testing.png)

**Abb. 5:** Die performance bezüglich mehrerer samples testen und beurteilen.

Dieser Test zeigt die performance des aktuellen Netzes für alle training samples. Die Spalte error zeigt den eigentlichen Fehler und, per Rahmenfarbe, eine simple Interpretation der prediction: korrekt/grün, wenn die Abweichung vom target kleiner ist als ±0.5, ansonsten falsch/rot.

In Orange wird oben auch eine Einschätzung der gesamten Leistung (cost) mit diesen samples angezeigt.

### Aufgabe 14

Klicke unter testing auf **test with train data**. Füge einen Screenshot ein:

?? System: Screenshot-Feld «Training samples – vor dem 500-Epochen-Training».

**Beispiel – dein Ergebnis darf abweichen:** Beispielergebnis vor dem längeren Training. Die dargestellten outputs und der cost-Wert gehören zu diesem konkreten Durchlauf und dürfen abweichen.

![Testing results (train data) nach 41 Epochen: outputs nähern sich den targets, cost ca. 0.012.](img/l-test-train-vorher.png)

**Darauf kommt es an:**

- Der Screenshot zeigt «testing results (train data, 6 samples)».
- Du kannst an output, error und cost ablesen, wie gut das Netz die training samples aktuell beurteilt.

### Aufgabe 15

Informiere dich im Erklärtext unterhalb der App über die Unterschiede zwischen den Begriffen error, loss und cost. Du kannst die Begriffe hier anklicken oder direkt im [Infotext der App](https://nicolasruh.github.io/nnplayground/#error-function) nachlesen.

Erkläre in je einem Satz, was error, loss und cost bedeuten.

**Musterlösung:** error bezeichnet hier die gerichtete Abweichung zwischen output und target bei einem Beispiel (output − target). loss ist ein nicht negativer Fehlerwert für ein einzelnes sample, beispielsweise der quadrierte error. cost fasst die losses mehrerer samples zusammen; in NNPlayground wird dafür der Durchschnitt verwendet.

**Darauf kommt es an:**

- error: Abweichung bei einem Output-Neuron (mit Vorzeichen).
- loss: Fehler eines ganzen samples (nicht negativ).
- cost: Durchschnitt der losses über mehrere samples.

Vermutlich werden in deinem Projekt nicht alle training samples korrekt erkannt. Also mehr trainieren:

### Aufgabe 16

Lasse learning rate = 0.3, momentum = 0 und epochs = 500. Klicke einfach auf **train 500 epochs** und warte bis zum Ende. Beobachte, wie sich cost während des Trainings entwickelt.

?? System: Screenshot-Feld «Trainingsgraph – erstes Training».

**Beispiel – dein Ergebnis darf abweichen:** Im gezeigten Beispiel sinkt cost während des Trainings stark und liegt am Ende ungefähr bei 0.0003. Das zeigt, dass das Netz seine outputs zunehmend an die targets der training samples angepasst hat. Der genaue Kurvenverlauf kann variieren.

![Trainingsgraph: cost fällt in den ersten Epochen steil und nähert sich danach 0.](img/l-trainingsgraph.png)

Vermutlich ist cost während des Trainings deutlich gesunken, das Netz hat etwas gelernt. Genauer:

### Aufgabe 17

Klicke unter testing auf **test with train data**. Füge einen Screenshot ein:

?? System: Screenshot-Feld «Training samples – nach dem Training».

**Beispiel – dein Ergebnis darf abweichen:** Nach dem Training liegen die outputs der sechs training samples nahe bei ihren targets; alle werden nach der einfachen Farblogik der App korrekt beurteilt. Auch dieser Screenshot ist nur ein mögliches Resultat.

![Testing results (train data) nach 541 Epochen: outputs nahe an den targets, alle Rahmen grün, cost ca. 0.0003.](img/l-test-train-nachher.png)

### Aufgabe 18

Fasse die Ergebnisse zusammen: a) wie funktioniert das training neuronaler Netze und b) was genau hat dein Netz gelernt?

**a)**

**Musterlösung:** Beim training wird für ein sample zunächst per forward propagation ein output berechnet. Der Vergleich mit dem target liefert error beziehungsweise loss. Anschliessend wird per backpropagation bestimmt, in welche Richtung die weights verändert werden müssen, damit der loss kleiner wird. Eine epoch verarbeitet alle training samples einmal. Über viele Epochen soll dadurch der gemeinsame cost sinken.

**Darauf kommt es an:**

- forward propagation liefert den output.
- Vergleich mit dem target ergibt error / loss.
- backpropagation bestimmt, wie die weights angepasst werden.
- Viele epochs wiederholen das, bis die cost klein ist.

**b)**

**Musterlösung:** Das Netz hat zunächst vor allem weights gelernt, mit denen es die sechs training samples passend beurteilt. Das beweist noch nicht, dass es die allgemeine Regel «glücklich oder nicht glücklich» gelernt hat. Dafür muss es auch bei unbekannten test samples gute predictions liefern.

**Darauf kommt es an:**

- Das Gelernte steckt in den weights.
- Gelernt wurde zunächst nur für die training samples.
- Ob die allgemeine Aufgabe gelernt wurde, zeigen erst die test samples.

---

# 6. Generalisierung

**Ca. 15 min**

Es ist zu erwarten, dass dieses Netz innerhalb von 500 Epochen training ein Set von weights gefunden hat, das mit den training samples nur minimale Abweichungen zwischen prediction und target zeigt. Aber darum geht es nur indirekt: Die training samples sind gedacht als (hier nur 6) Beispiele für eine allgemeinere Aufgabe (hier: glückliche Smileys von unglücklichen unterscheiden). Um zu beurteilen, inwiefern das Netz die allgemeine Aufgabe lösen kann (Generalisierung), testen wir es mit weiteren Beispielen, die während des Trainings nicht verarbeitet wurden (test samples).

### Aufgabe 19

Klicke unter testing auf **test with test data**.

**a)** Füge einen Screenshot ein:

?? System: Screenshot-Feld «Test samples – erster Trainingsdurchlauf».

**Beispiel – dein Ergebnis darf abweichen:** Beispiel für test with test data nach dem ersten selbst durchgeführten Training:

![Testing results (test data, 5 samples) nach dem ersten Training: samples 4 und 5 werden falsch beurteilt.](img/l-test-test-1.png)

**b)** Beurteile die Generalisierungsfähigkeit deines Netzes: Hat es die allgemeine Aufgabe gelernt? Mit welchen samples hat es Mühe?

*Antwortfeld: Dein Urteil (mit Bezug auf einzelne samples):*

**Beispiel – dein Ergebnis darf abweichen:** In diesem Beispiel generalisiert das Netz nur teilweise. Die test samples 4 und 5 werden als nicht glücklich beurteilt, obwohl ihr target 1 ist. Die samples 9 und 10 werden korrekt als nicht glücklich erkannt. Bei sample 11 (target 0.5) liegt der output mit etwa 0.10 deutlich unter dem neutralen target. Andere Trainingsdurchläufe können ein anderes Muster zeigen.

**Darauf kommt es an:**

- Nennt konkrete test samples mit ihrer Nummer.
- Vergleicht output und target mit Zahlen.
- Zieht ein Fazit: Aufgabe gelernt, teilweise oder nicht.

### Aufgabe 20

Trainiere das Netz noch einmal neu und teste dann Trainingserfolg und Generalisierungsfähigkeit: **Reset** → **train 500 epochs** → **test with train data** und **test with test data**.

**a)** Füge die Ergebnisse beider Tests ein:

?? System: Screenshot-Feld «Training samples – zweiter Durchlauf».

?? System: Screenshot-Feld «Test samples – zweiter Durchlauf».

**Beispiel – dein Ergebnis darf abweichen:** test with train data – mögliches Ergebnis:

![Testing results (train data) nach dem zweiten Training.](img/l-train-2.png)

test with test data – mögliches Ergebnis:

![Testing results (test data) nach dem zweiten Training.](img/l-test-2.png)

**b)** Beurteile den Trainingserfolg dieser Version: Ist die prediction wieder nahe an den targets? Gilt das für alle training samples? Sind die Werte genau gleich wie letztes Mal? Warum (nicht)?

*Antwortfeld: Dein Urteil:*

**Beispiel – dein Ergebnis darf abweichen:** Der Trainingserfolg ist in diesem Durchlauf sehr gut: Die outputs aller training samples liegen nahe bei ihren targets, und cost ist mit ungefähr 0.00045 sehr klein. Die Werte sind nicht exakt gleich wie beim ersten Training, weil neue Zufallsgewichte verwendet wurden und die Reihenfolge der samples innerhalb der Epochen variiert.

**Darauf kommt es an:**

- Beurteilt alle training samples, nicht nur eines.
- Erkennt, dass die Werte nicht identisch sind.
- Begründet mit Zufallsgewichten und wechselnder Reihenfolge der samples.

**c)** Beurteile die Generalisierungsfähigkeit dieser Version: Werden jetzt alle samples korrekt beurteilt? Gibt es mit denselben samples Probleme wie vorher? Warum (nicht)?

?? System: Als Vergleich erscheinen Vorschauen dieser Screenshot-Felder: «Test samples – erster Durchlauf».

*Antwortfeld: Dein Urteil:*

**Beispiel – dein Ergebnis darf abweichen:** Auch die Generalisierung ist diesmal besser (cost bei den test samples etwa 0.065 statt 0.135), aber nicht perfekt. Sample 4 wird weiterhin falsch beurteilt; sample 5 wird nun korrekt erkannt. Die samples 9 und 10 werden richtig beurteilt, und sample 11 liegt mit etwa 0.21 näher an seinem target 0.5 als beim ersten Training. Dass sich gerade sample 5 verbessert, zeigt: Verschiedene Trainingsdurchläufe können trotz gleicher Daten unterschiedliche Generalisierungsleistungen ergeben.

**Darauf kommt es an:**

- Vergleicht die test samples mit dem ersten Durchlauf.
- Nennt Samples, die weiterhin oder neu Probleme machen.
- Erkennt, dass gleiche Daten unterschiedliche Ergebnisse liefern können.

### Aufgabe 21

Noch ein Vergleich: Lade das Smileys-Projekt neu – damit werden die weights wieder in den bereits vortrainierten Zustand versetzt. Führe wieder beide Tests durch.

**a)** Füge die Ergebnisse beider Tests ein:

?? System: Screenshot-Feld «Training samples – vortrainiertes Netz».

?? System: Screenshot-Feld «Test samples – vortrainiertes Netz».

**Beispiel – dein Ergebnis darf abweichen:** Trainingserfolg (test with train data):

![Testing results (train data) mit den vortrainierten weights.](img/l-train-vortrainiert.png)

Generalisierung (test with test data):

![Testing results (test data) mit den vortrainierten weights.](img/l-test-vortrainiert.png)

**b)** Beurteile diesen Durchgang im Vergleich zu deinen selbst durchgeführten Trainings: Sind Trainingserfolg und Generalisierungsfähigkeit vergleichbar? Wo ergeben sich die grössten Unterschiede? Was könnte der Grund dafür sein?

?? System: Als Vergleich erscheinen Vorschauen dieser Screenshot-Felder: «Training samples – nach dem Training», «Training samples – zweiter Durchlauf», «Test samples – erster Durchlauf», «Test samples – zweiter Durchlauf».

*Antwortfeld: Dein Urteil:*

**Beispiel – dein Ergebnis darf abweichen:** Im vorhandenen test-data-Screenshot erreicht das vortrainierte Netz mit cost ≈ 0.02842 die beste Generalisierungsleistung der drei gezeigten Hauptdurchläufe; die vier eindeutigen test samples liegen innerhalb der einfachen Fehlergrenze (output näher am target als am Gegenteil).

Die Unterschiede lassen sich sicher auf andere weights zurückführen; ohne Kenntnis des ursprünglichen Trainings sollte man aber nicht behaupten, welcher einzelne Trainingsfaktor dafür verantwortlich war.

**Darauf kommt es an:**

- Vergleicht alle drei Durchläufe.
- Nennt die grössten Unterschiede bei konkreten samples.
- Führt Unterschiede auf andere weights zurück und bleibt bei Vermutungen vorsichtig.

**Merke:** Unterschiede zwischen den Screenshots der drei Durchläufe können sich nur daraus ergeben, dass jeweils ein anderes Set von weights verwendet wird: bei zweien davon hast du das training selbst durchgeführt.

### Aufgabe 22

Das grosse Bild: Vergleiche die resultierende Generalisierungsfähigkeit der verschiedenen Trainingsdurchläufe (siehe deine Screenshots).

**a)** Klappt das Generalisieren immer gleich gut? Sind immer dieselben test samples problematisch?

?? System: Als Vergleich erscheinen Vorschauen dieser Screenshot-Felder: «Test samples – erster Durchlauf», «Test samples – zweiter Durchlauf», «Test samples – vortrainiertes Netz».

**Beispiel – dein Ergebnis darf abweichen:** Nein. In den gezeigten Durchläufen bleibt sample 4 bei den beiden selbst trainierten Netzen problematisch, sample 5 wird dagegen einmal falsch und einmal korrekt beurteilt. Die samples 9 und 10 sind in allen gezeigten Tests vergleichsweise stabil. Diese Beobachtung gilt nur für die vorliegenden Durchläufe und ist kein allgemeines Gesetz.

**b)** Wieso ergeben sich überhaupt Unterschiede, wo doch der Prozess immer gleich war?

*Antwortfeld: Hinweis: Gab es vielleicht doch minimale Unterschiede zwischen deinen beiden Durchläufen? Welche?*

**Musterlösung:** Die Startgewichte werden zufällig gewählt, und die Reihenfolge der training samples wird innerhalb der Epochen variiert. Ein nichtlineares Netz kann deshalb bei gleichen Einstellungen unterschiedliche Wege durch den Lernprozess nehmen und bei verschiedenen weight-Sätzen enden.

Dass auch die Reihenfolge einen Einfluss hat, zeigen beispielhaft die folgenden Ergebnisse, bei denen zwei Trainingsdurchläufe mit denselben Startgewichten gestartet wurden: Im ersten Durchlauf werden die samples 4 und 5 knapp richtig beurteilt (outputs ca. 0.57 und 0.56), im zweiten knapp falsch (ca. 0.45 und 0.49).

![Testing results (test data) nach dem ersten Training mit bestimmten Startgewichten, cost ca. 0.063.](img/l-reihenfolge-a.png)

![Testing results (test data) nach einem zweiten Training mit denselben Startgewichten, cost ca. 0.081.](img/l-reihenfolge-b.png)

**Darauf kommt es an:**

- Nennt zufällige Startgewichte.
- Nennt die wechselnde Reihenfolge der samples.

**c)** Was könnte man (am training) ändern, damit die test samples zuverlässiger erkannt werden?

**Musterlösung:** Am wichtigsten wären mehr und vielfältigere training samples, besonders Beispiele, die den bisher problematischen test samples ähneln. Die Klassen sollten ausgewogen vertreten sein; für neutrale Smileys wären eigene Beispiele mit passendem target nötig. Zusätzlich könnte man learning rate, Zahl der Epochen oder Netzwerkgrösse systematisch untersuchen und mehrere Trainingsdurchläufe vergleichen, möglicherweise gibt es effizientere Settings.

**Darauf kommt es an:**

- Mehr und vielfältigere training samples.
- Beispiele, die den problematischen test samples ähneln.
- Eventuell Parameter (learning rate, epochs, Netzgrösse) untersuchen.

**d)** Wieso können neuronale Netze überhaupt (mehr oder weniger gut) generalisieren? Genauer: Wieso können Netze auch unbekannte Beispiele beurteilen, und weshalb ist dieses Urteil zumindest oft korrekt?

**Musterlösung:** Alle samples werden mit denselben weights verarbeitet. Während des Trainings bilden sich in diesen weights statistische Muster ab, die für mehrere Beispiele gemeinsam nützlich sind. Ein unbekanntes sample mit ähnlichen Merkmalen benutzt dieselben weights, erzeugt deshalb ähnliche Aktivierungen und oft einen passenden output. Generalisierung gelingt vor allem dann, wenn die training samples die späteren Fälle gut repräsentieren; bei stark abweichenden Beispielen kann sie scheitern.

**Darauf kommt es an:**

- Alle samples benutzen dieselben weights.
- Ähnliche inputs führen zu ähnlichen activations und outputs.
- Es klappt nur, wenn die training samples die neuen Fälle gut abdecken.

**e)** ★ Wieso ist sample 11 eigentlich kein fairer Test? Wie könnte man ihn fairer machen?

**Musterlösung:** Sample 11 hat target 0.5 und steht damit für einen neutralen oder unsicheren Fall. Unter den training samples gibt es jedoch nur targets 0 und 1; das Netz erhält also kein vergleichbares neutrales Beispiel. Fairer wäre der Test, wenn mehrere neutrale Smileys mit target 0.5 zu den training samples gehören würden. Alternativ müsste man die Aufgabe konsequent binär definieren und den neutralen Fall aus dem Test entfernen.

---

# 7. Lernkontrolle

**Exit Ticket**

?? System: Dieses Kapitel ist online als Lernkontrolle hervorgehoben.

### Aufgabe 23

Formuliere dein gegenwärtiges Verständnis, indem du die angefangenen Sätze beendest – du darfst auch mehrere Sätze schreiben, gerne unter Bezug auf die anderen in diesem Arbeitsblatt (und in den Erklärtexten unterhalb der App) verwendeten Fachbegriffe.

**1)** Ein sample ist …

**Musterlösung:** Ein sample ist ein einzelnes Beispiel: Es besteht aus den input-Werten und dem zugehörigen target. In diesem Projekt bilden 1600 Pixelwerte die inputs, das target ist eine Zahl zwischen 1 (= glücklich) und 0 (= nicht glücklich).

**Darauf kommt es an:**

- input-Werte und target gehören zusammen.
- Hier: 1600 Pixelwerte und ein target (1 oder 0).

**2)** Beim Testen (testing) …

**Musterlösung:** Beim testing werden samples per forward propagation verarbeitet, ohne die weights zu verändern. Output beziehungsweise prediction werden mit dem target verglichen, um die performance zu beurteilen. Test samples wurden zuvor nicht zum Training verwendet.

**Darauf kommt es an:**

- Die weights ändern sich nicht.
- output wird mit dem target verglichen.
- Test samples sind nicht Teil des trainings.

**3)** Beim training …

**Musterlösung:** Beim training werden die training samples wiederholt verarbeitet. Aus der Abweichung zwischen output und target wird berechnet, wie die weights angepasst werden sollen. Dadurch sollen loss (Fehler pro sample) und cost (durchschnittlicher Fehler über mehrere samples, z. B. pro epoch) kleiner werden.

**Darauf kommt es an:**

- Samples werden wiederholt verarbeitet.
- Aus dem error werden Anpassungen der weights berechnet.
- Ziel: kleinere loss und cost.

**4)** Unter weights versteht man …

**Musterlösung:** Unter weights versteht man die Zahlen an den Verbindungen zwischen Neuronen. Sie bestimmen, wie stark und mit welchem Vorzeichen die Aktivierung eines Neurons die Neuronen der nächsten Schicht beeinflusst.

Innerhalb einer gegebenen Architektur bestimmen ausschliesslich die weights, wie ein Netz die inputs verarbeitet und zu welchem «Urteil» es jeweils kommt. Der Lernprozess verändert ausschliesslich die weights. Somit steckt das Gelernte (das «Wissen» bzw. «Können» eines Netzwerks) in den weights.

**Darauf kommt es an:**

- Zahlen an den Verbindungen zwischen Neuronen.
- Sie bestimmen, wie die inputs verarbeitet werden.
- Training verändert nur die weights: Das Gelernte steckt in ihnen.

**5)** Generalisation bedeutet …

**Musterlösung:** Generalisation bedeutet, dass ein Netz nicht nur bei den training samples kleine Fehler erreicht, sondern auch unbekannte test samples zuverlässig beurteilt. Im besten Fall hat es also die eigentliche Aufgabe (hier: glückliche Smileys von unglücklichen zu unterscheiden) gelernt. Wirklich sicher sein kann man aber nie, denn dafür müsste man das Netz mit allen (theoretisch) möglichen Beispielen testen. Schon am Beispiel der Smileys zeigt sich: Das sind mindestens SEHR viele (wenn man Grauwerte zulässt, gibt es sogar unendlich viele potenzielle Smileys, d. h. Verteilungen von 1600 Zahlenwerten zwischen 0 und 1).

**Darauf kommt es an:**

- Gute Ergebnisse auch bei unbekannten (test) samples.
- Die allgemeine Aufgabe wurde gelernt, nicht nur die training samples.
- Vollständig sicher kann man nie sein.

---

# 8. Optionale Vertiefung mit Kurzexperiment

**Für Schnelle oder eine zweite Lektion**

?? System: Dieses Kapitel ist optional und zählt nicht zum Fortschritt des Pflichtteils.

Wenn ein neuronales Netz eine allgemeine Aufgabe lernen soll, dann braucht es dafür genügend (bezüglich Umfang und Qualität) Trainingsbeispiele. Versuche dir vorzustellen, wie viele verschiedene Verteilungen von 1600 Zahlen es gibt, die grob ein Smiley darstellen. Die allgemeine Aufgabe wäre erst dann vollkommen gelöst (= perfekte Generalisierung), wenn das Netz (oder dein Gehirn) all diese potenziellen Beispiele korrekt als entweder glücklich oder eben nicht beurteilen könnte. Es scheint offensichtlich viel verlangt, diese allgemeine Aufgabe auf der Basis von lediglich je 3 Beispielen für glückliche bzw. unglückliche Zahlenverteilungen zu erlernen. Eigentlich ist eher erstaunlich, dass es – zumindest im Ansatz – überhaupt funktioniert (siehe vorheriges Kapitel):

**Merke:** Ähnliche inputs werden durch die (für alle samples gleichen) weights ähnlich gewichtet und produzieren daher ähnliche outputs. Wenn sich das Netz also während des Trainings an die Verarbeitung eines bestimmten samples anpasst, lernt es dabei immer auch gleich etwas über weitere, «ähnliche» Beispiele. Aber waren die training samples einem neuen test sample ähnlich genug?

Wenn ein Netz mit den Trainingsdaten eine gute Leistung zeigt, aber ungenügend generalisiert, dann liegt das meist daran, dass die Trainingsbeispiele den ungleich grösseren Bereich aller möglichen Beispiele nur ungenügend abdecken. Wenn wir die Generalisierungsleistung des Netzes verbessern wollen, brauchen wir also mehr und/oder bessere training samples. Ausprobieren:

### Aufgabe 24 – optional

Füge im bisherigen Projekt weitere Trainingsdaten hinzu, also mehrere Beispiele für glückliche und nicht glückliche (ggf. auch neutrale) Smileys. Setze auch die target-Werte entsprechend und markiere die neuen Beispiele als training samples. Behalte die test samples bei.

### Aufgabe 25 – optional

Setze die weights zurück und trainiere dann das Netz neu (500 epochs).

### Aufgabe 26 – optional

Beurteile die performance nach dem training: Hat das Netz gelernt, auch die zusätzlichen samples korrekt zu beurteilen?

### Aufgabe 27 – optional

Teste dann, ob sich die Leistung mit den test samples verbessert hat:

- Falls nein: mehr Trainingsdaten einfügen, Beispiele wählen, die den test samples ähneln.
- Falls ja: Stabilität testen mit weiteren Trainingsdurchläufen, dazwischen weights zurücksetzen.

**Hinweis:** Noch ein praktischer Hinweis: Den aktuellen Zustand eines Projekts kannst du (ganz oben) speichern. Klicke dafür auf **save project via JSON** und dann auf **save project to file**. Später kannst du den Zustand über **edit or load project via JSON** und **load project from file** wiederherstellen.

### Aufgabe 28 – optional

Belege dein bestes Generalisierungsergebnis mit entsprechenden Screenshots:

Wähle die passenden Ansichten aus und füge jede in das eigene Feld ein:

?? System: Screenshot-Feld «Data-Tabelle mit den ergänzten samples».

?? System: Screenshot-Feld «Trainingsgraph des besten Durchlaufs».

?? System: Screenshot-Feld «Testing results – training samples».

?? System: Screenshot-Feld «Testing results – test samples».

?? System: Screenshot-Feld «Zusätzlicher Live-Test 1 (optional)».

?? System: Screenshot-Feld «Zusätzlicher Live-Test 2 (optional)».

?? System: Für diese Frage ist keine Musterlösung hinterlegt.
