const P = (...paragraphs) => paragraphs.join('\n\n');
const text = (value) => ({ type: 'text', text: value });
const merke = (value) => ({ type: 'merke', text: value });
const line = (label = '') => ({ kind: 'line', label });
const area = (label = '', rows = 3) => ({ kind: 'text', label, rows });
const table = (caption, head, rows) => ({ type: 'table', caption, head, rows });
const grid = (label, cols, rows) => ({
  kind: 'table',
  label,
  rowHeader: 'Fall',
  cols: cols.map((col, i) => ({ key: `c${i}`, label: col })),
  rows: rows.map(([id, label]) => ({ id, label })),
});
const task = (id, value, questions) => ({ type: 'task', id, text: value, questions });
const question = (id, prompt, fields, solution) => ({ id, prompt, fields, solution: { text: solution } });

export default {
  id: 'training',
  label: 'AB3_training',
  shortTitle: 'AB3_training',
  brand: 'NN Playground',
  title: 'Wie lernt ein Netz aus Beispielen?',
  subtitle: 'Training und gemeinsame Gewichte',
  appRoot: '../../',
  facts: [
    { label: 'Zeit', value: 'ca. 90 min + Vertiefungen' },
    { label: 'Niveau', value: '11./12. Klasse' },
    { label: 'Fokus', value: 'vorhersagen · trainieren · erklären' },
  ],
  leitfrage: 'Wie verändert das Training die weights – und was bedeutet das für andere Beispiele?',
  footer: 'NNPlayground · Arbeitsstand: überarbeitete Online-Version',
  intro: [
    { type: 'heading', text: 'Das kannst du nach diesem Arbeitsblatt' },
    { type: 'goals', items: [
      '[[input|Inputs]], [[target]], [[output]] und [[error]] bei einem Beispiel unterscheiden.',
      'Eine einzelne Gewichtsänderung für ein einfaches Netz nachvollziehen.',
      'Erklären, warum das [[training]] eines Beispiels auch andere outputs verändert.',
      'Beschreiben, warum mehrere Beispiele wiederholt trainiert werden.',
      'Trainingsverläufe, learning rates und Ergebnisse mehrerer Durchläufe vergleichen.',
    ] },
    { type: 'heading', text: 'Startklar' },
    text(P(
      'Öffne die [NNPlayground-App](app:) und dieses Arbeitsblatt nebeneinander. Ein anderes Arbeitsblatt ist nicht vorausgesetzt. Arbeite nach Möglichkeit zu zweit; wechselt euch beim Bedienen und Protokollieren ab.',
      'Deine Eingaben werden in diesem Browser gespeichert; sichere sie regelmässig über **Meine Daten**. Gib bei jeder Frage zuerst deine eigene Antwort ein. Danach kannst du die Musterlösung anzeigen und deine Antwort selbst einschätzen.',
      'Wähle unter **Projects** das Projekt **perceptron**. Es enthält ein einfaches Netz mit zwei inputs und einem output. Unter **Data** stehen vier Beispiele ([[sample|samples]]); alle sind als training samples markiert. Jeder target-Wert gibt an, welchen output wir für dieses Beispiel möchten.',
    )),
    table('Die vier Beispiele', ['Sample', 'A = i1', 'B = i2', 'target'], [['1', '0', '0', '0'], ['2', '0', '1', '0'], ['3', '1', '0', '0'], ['4', '1', '1', '1']]),
    text('Die Regel heisst **AND**: Nur wenn beide inputs 1 sind, ist das gewünschte Ergebnis 1. Das Netz berechnet zunächst einen output zwischen 0 und 1. Für eine Entscheidung ordnen wir outputs unter 0.5 der Klasse 0 und outputs ab 0.5 der Klasse 1 zu.'),
    { type: 'profile' },
  ],
  chapters: [
    {
      id: 'kap-ausgangslage',
      title: 'Ausgangslage: Was soll das Netz lernen?',
      time: '7 min',
      blocks: [
        text('Jede Verbindung zum output-Neuron hat ein veränderbares [[weights|weight]]. Zusätzlich gibt es einen [[bias|Bias-Knoten]] mit dem festen Wert 1 und einem eigenen Verbindungsgewicht. Seine Bezeichnung meint hier einen Bestandteil des Netzes, nicht einen Bias im Sinne einer systematischen Modellverzerrung.'),
        task('t-ausgangswerte', P(
          'Stelle für den gemeinsamen Ausgangspunkt alle drei weights auf 0: Klicke unter **Weights** auf **edit or load weights via JSON**, ersetze den Inhalt durch `[[[0, 0, 0]]]` und bestätige mit **set weights**. Stelle unter **Training** die **learning rate** auf `0.3` und **momentum** auf `0`.',
          'Die drei Zahlen sind die weights von A, von B und vom Bias-Knoten – in dieser Reihenfolge. Klicke nacheinander in der Data-Tabelle auf sample 1 und sample 4 und lies die outputs in der **network visualisation** ab.',
        ), [
          question('q-ausgangswerte', 'Trage output und error = output − target ein.', [grid('Werte vor dem Training:', ['target', 'output', 'error'], [['1', '1 · 00'], ['4', '4 · 11']])], 'Für beide samples ist der output 0.5. Der error beträgt für sample 1 bei target 0 also +0.5 und für sample 4 bei target 1 −0.5.'),
        ]),
        task('t-richtung', 'Vergleiche die beiden samples und ihre targets.', [
          question('q-richtung', 'In welche Richtung müsste sich der output jeweils bewegen, damit er näher an seinem target liegt? Können die beiden samples als einzelne, voneinander unabhängige Speicherplätze im Netz betrachtet werden?', [area('', 4)], 'Bei sample 1 müsste der output sinken, bei sample 4 steigen. Die samples sind Datenbeispiele; sie besitzen keine eigenen Gewichte im Netz. Beide werden mit denselben weights verarbeitet.'),
        ]),
        merke('Der [[error]] ist hier die gerichtete Abweichung **output − target**. Beim Training werden weights verändert; input und target des Beispiels bleiben dabei gleich.'),
      ],
    },
    {
      id: 'kap-trainingsschritt',
      title: 'Einen Trainingsschritt nachvollziehen',
      time: '13 min',
      blocks: [
        text(P(
          'Für dieses einzelne output-Neuron berechnet die App bei **momentum = 0** die Änderung jedes eingehenden weights nach:',
          '**Änderung = learning rate × (target − output) × output × (1 − output) × eingehender Wert**',
          'Der Faktor `output × (1 − output)` berücksichtigt, wie empfindlich die Sigmoidfunktion auf eine Änderung der gewichteten Summe reagiert. Du musst ihn für diese Aufgabe nicht herleiten. Für eine Verbindung vom Bias-Knoten ist der eingehende Wert immer 1.',
        )),
        task('t-schritt-rechnen', 'Wähle **sample 4** (A = 1, B = 1, target = 1). Vor dem Training sind alle weights 0 und der output ist 0.5.', [
          question('q-schritt-rechnen', 'Berechne die Änderung des weights von A: 0.3 × (1 − 0.5) × 0.5 × (1 − 0.5) × 1 = ? Wie gross sind die Änderungen der beiden anderen weights? Notiere anschliessend das neue Weight-Set [wA, wB, wBK].', [line('Änderung von wA:'), area('Weitere Änderungen und neues Weight-Set:')], 'Jede Änderung beträgt +0.0375: Auch bei B und beim Bias-Knoten ist der eingehende Wert 1. Aus [0, 0, 0] wird [0.0375, 0.0375, 0.0375].'),
        ]),
        task('t-schritt-pruefen', 'Prüfe deine Rechnung: Kontrolliere, dass sample 4 ausgewählt ist, und klicke **einmal** auf **train current sample**. Lies die weights unter **Weights** und den output in der network visualisation ab.', [
          question('q-schritt-pruefen', 'Stimmen Richtung und Grössenordnung mit deiner Rechnung überein? Warum zeigt die App die weights nicht unbedingt mit genau vier Nachkommastellen an?', [area()], 'Alle drei weights steigen auf 0.0375; der output steigt von 0.50 auf ungefähr 0.53. Die Vorschau unter Weights zeigt gerundet etwa 0.037 bzw. 0.038; der intern verwendete Wert wird dadurch nicht auf drei Nachkommastellen reduziert.'),
        ]),
        task('t-anderes-sample', 'Wechsle nun zu **sample 1**. Lies seinen output erneut ab und vergleiche ihn mit dem Ausgangswert.', [
          question('q-anderes-sample', 'Hat sich sein error verbessert oder verschlechtert? Erkläre, welche Verbindung für diesen Fall eine Rolle spielt.', [area()], 'Der output steigt von 0.50 auf ungefähr 0.51. Weil das target 0 ist, wird der error grösser: Für dieses sample ist die Änderung schlechter. Bei A = 0 und B = 0 tragen die beiden input-Verbindungen nichts zur Summe bei; die veränderte Verbindung vom Bias-Knoten erhöht sie.'),
        ]),
        merke('Training an einem sample kann einem anderen helfen oder schaden. Alle samples verwenden dieselben weights; das Netz speichert nicht für jedes sample einen separaten output.'),
      ],
    },
    {
      id: 'kap-ein-beispiel',
      title: 'Ein Beispiel mehrfach trainieren',
      time: '10 min',
      blocks: [
        task('t-mehrfach', 'Wähle wieder **sample 4**. Klicke noch **19-mal** auf **train current sample**, sodass es seit dem Zurücksetzen insgesamt 20-mal trainiert wurde. Beobachte den output und die weights.', [
          question('q-mehrfach', 'Notiere den output von sample 4 und wechsle danach zu sample 1. Notiere auch dessen output und vergleiche beide mit ihren targets.', [area('Outputs und Vergleich:')], 'Bei den angegebenen Ausgangswerten und Einstellungen liegt sample 4 nach 20 Schritten bei ungefähr 0.78 und damit näher bei target 1. Sample 1 liegt bei ungefähr 0.61 und damit weiter von target 0 entfernt als zuvor. Kleine Abweichungen durch gerundetes Ablesen sind möglich.'),
        ]),
        task('t-gegenbeispiel', 'Trainiere jetzt **sample 1 genau einmal**. Vergleiche die drei weights vor und nach diesem Schritt und wähle anschliessend wieder sample 4.', [
          question('q-gegenbeispiel', 'Welche weights ändern sich bei diesem Schritt? Was passiert mit den outputs der beiden samples? Begründe mithilfe der eingehenden Werte 0, 0 und 1.', [area('', 4)], 'Die input-weights bleiben bei diesem Schritt unverändert: Ihre eingehenden Werte sind 0. Das weight vom Bias-Knoten sinkt, da dessen eingehender Wert 1 und der output von sample 1 zu hoch ist. Dadurch sinken die outputs beider samples; sample 1 wird besser, sample 4 etwas schlechter. Ungefähr: sample 1 von 0.61 auf 0.60, sample 4 von 0.78 auf 0.78 (ungerundet etwa 0.784 auf 0.777).'),
        ]),
      ],
    },
    {
      id: 'kap-alle-beispiele',
      title: 'Mit allen Beispielen lernen',
      time: '10 min',
      blocks: [
        text('Eine [[epoch]] verarbeitet jedes als training sample markierte Beispiel einmal. Die Reihenfolge wird vor jeder epoch zufällig gemischt. In dieser App wird nach jedem Beispiel ein Gewichtsschritt ausgeführt, nicht erst am Ende der epoch.'),
        task('t-epochen', 'Prüfe, dass bei allen vier samples in der Data-Tabelle **train?** angekreuzt ist. Klicke fünfmal auf **train 1 epoch**. Die App zeigt dabei jeweils die einzelnen Beispiele. Prüfe danach mit **test with train data** die vier outputs und targets.', [
          question('q-epochen', 'Wurde jedes Beispiel in diesen fünf Epochen gleich oft trainiert? Muss der error jedes einzelnen Beispiels nach jeder epoch kleiner sein?', [area()], 'Jedes der vier training samples wurde fünfmal präsentiert; die Reihenfolge kann sich ändern. Der error eines einzelnen Beispiels muss nicht in jeder epoch sinken, weil die Schritte für andere samples dieselben weights verändern.'),
        ]),
        task('t-and-training', 'Schliesse das Testfenster mit **close**. Stelle **epochs** auf `500` und klicke auf **train**. Warte bis zum Ende, schliesse den Trainingsgraphen mit **close** und teste erneut mit **test with train data**.', [
          question('q-and-training', 'Vergleiche die vier outputs mit den targets. Welche AND-Entscheidungen trifft dein Netz? Warum ist ein guter Vergleich aller vier Fälle aussagekräftiger als ein Blick auf sample 4 allein?', [grid('Vier Fälle:', ['output', 'Entscheidung'], [['1', '1 · 00'], ['2', '2 · 01'], ['3', '3 · 10'], ['4', '4 · 11']]), area('Erklärung:')], 'Typischerweise liegen die outputs der ersten drei samples unter 0.5 und der output von sample 4 darüber: Das Netz bildet AND für diese vier Beispiele ab. Die genauen Zahlen hängen unter anderem von der zufälligen Reihenfolge ab. Sample 4 allein zeigt nicht, ob die anderen drei Fälle ebenfalls passend beurteilt werden.'),
        ]),
        { type: 'hinweis', text: 'Falls noch nicht alle vier Entscheidungen stimmen, trainiere weitere 500 Epochen und teste erneut.' },
      ],
    },
    {
      id: 'kap-gradient',
      title: 'Cost und Gradient Descent',
      time: '10 min',
      blocks: [
        text(P(
          'Der error beschreibt die gerichtete Abweichung output − target eines outputs. Der loss ist ein nicht negativer Fehlerwert für ein sample; der cost fasst die losses der betrachteten samples als Durchschnitt zusammen. Je kleiner der cost, desto besser passen die outputs insgesamt zu diesen targets.',
          'Stell dir den cost als Höhe einer Landschaft vor: Die aktuelle Position entspricht allen weights zusammen. Gradient Descent sucht schrittweise eine Richtung bergab und verändert die weights entsprechend. Backpropagation liefert dafür Informationen darüber, wie die weights den Fehler beeinflussen. Die learning rate bestimmt die Schrittgrösse mit.',
          'Das ist ein Bild, keine Garantie: In dieser App wird nach jedem einzelnen training sample ein Schritt ausgeführt. Die Richtung kann deshalb wechseln und der gemeinsame cost muss nicht nach jedem Schritt sinken.',
        )),
        task('t-gradient-graph', 'Starte vom zuletzt trainierten AND-Netz. Schliesse das Testfenster mit **close**, stelle **epochs** auf 100 und klicke **train**. Beobachte den Trainingsgraphen mit cost über die Epochen. Schliesse ihn mit **close** und teste mit **test with train data**.', [
          question('q-gradient-graph', 'Beschreibe den Verlauf und erkläre, was ein kleiner cost über diese vier training samples aussagt – und was nicht.', [area('', 4)], 'Der cost sinkt typischerweise weiter oder verändert sich bei bereits gutem Training nur wenig. Ein kleiner cost bedeutet passende outputs für diese training samples; er garantiert keine gute Vorhersage für andere Daten. Einzelne Schwankungen sind möglich.'),
        ]),
        task('t-gradient-denken', 'Übertrage das Bild der Landschaft auf das Lernen.', [
          question('q-gradient-denken', 'Was entsprechen Position, Höhe und Schritt? Warum müssen nicht alle Schritte für jedes einzelne sample eine Verbesserung bringen?', [area('', 4)], 'Die Position steht für das gesamte Weight-Set, die Höhe für den gemeinsamen cost und ein Schritt für die Gewichtsänderungen. Ein Schritt nach einem einzelnen sample kann anderen samples schaden, auch wenn das Training insgesamt einen kleinen cost anstrebt.'),
        ]),
      ],
    },
    {
      id: 'kap-durchlaeufe',
      title: 'Gleiche Aufgabe, verschiedene Trainingswege',
      time: '18 min',
      blocks: [
        text('Vergleiche bei allen Durchläufen dieselben vier AND-samples, dieselbe Architektur und dieselben Einstellungen: learning rate 0.3, momentum 0 und 500 epochs. Notiere jeweils die drei weights unter **Weights**, den cost im Testing-Fenster und die vier Entscheidungen. Die Zahlen bei Weights sind gerundet.'),
        task('t-startgleich', P(
          'Schliesse das Testfenster mit **close**. Stelle learning rate 0.3, momentum 0 und epochs 500 ein und setze die weights auf `[[[0, 0, 0]]]`. Klicke **train**, schliesse den Graphen mit **close** und teste mit **test with train data**. Notiere die vier outputs und den cost des ersten Laufs unten.',
          'Schliesse das Testfenster. Klicke unter **Weights** auf **save weights via JSON** und kopiere den vollständigen Text mit **copy to clipboard**. Füge ihn im Feld unten ein und schliesse das Speicherfenster mit **close**. So sicherst du die genauen Werte; die normale Vorschau ist gerundet. Alternativ kannst du die weights mit **save weights to file** als Datei sichern.',
          'Setze die weights erneut auf null und wiederhole Training und Test. Notiere auch dieses Ergebnis. Schliesse das Testfenster; kopiere deinen gesicherten Text aus dem Arbeitsblatt und füge ihn unter **edit or load weights via JSON** ein. Falls du eine Datei gesichert hast, verwende stattdessen **load weights from file**. Bestätige mit **set weights**. Architektur und Daten bleiben unverändert. Teste ohne weiteres Training erneut und vergleiche outputs und cost mit dem ersten Lauf. Der angezeigte Epochenzähler wird beim Laden zurückgesetzt.',
        ), [
          question('q-weights-sichern', 'Sichere hier den vollständigen Weight-Text des ersten Laufs für das spätere Wiederherstellen.', [area('Gesicherte weights (JSON):', 4)], 'Hier stehen die von dir gesicherten vollständigen weights. Sie hängen vom ersten Trainingslauf ab.'),
          question('q-startgleich', 'Vergleiche beide Weight-Sets, cost und Entscheidungen. Was kann trotz gleichem Start einen Unterschied machen?', [grid('Zwei Durchläufe mit gleichen Startgewichten:', ['weights [A, B, Bias-Knoten]', 'cost', 'Entscheidungen 00/01/10/11'], [['1', '1'], ['2', '2']]), area('Vergleich:')], 'Die Endgewichte und cost-Werte können leicht variieren, weil die samples vor jeder epoch zufällig neu gemischt werden. Typischerweise erreichen beide ähnliche cost-Werte und dieselben AND-Entscheidungen; ein konkretes Ergebnis ist nicht garantiert.'),
          question('q-weights-wiederherstellen', 'Vergleiche den ersten Lauf mit dem wiederhergestellten Zustand. Was bestimmt bei gleicher Architektur und gleichen inputs die outputs? Was gilt für den cost bei denselben targets?', [grid('Outputs vergleichen:', ['erster Lauf', 'wiederhergestellt'], [['1', '1 · 00'], ['2', '2 · 01'], ['3', '3 · 10'], ['4', '4 · 11']]), area('Cost und Erklärung:', 4)], 'Die outputs und der cost stimmen wieder überein, sofern die vollständigen weights, Architektur und Daten unverändert sind. Bei fester Architektur und Aktivierungsfunktion bestimmen die weights für einen gegebenen input den output; bei gleichen targets damit auch den cost. Wie die weights entstanden sind, spielt für diese Vorhersagen keine Rolle. Die weights allein sichern nicht unbedingt den Zustand für identisches Weitertrainieren, etwa frühere Änderungen für momentum.'),
        ]),
        task('t-startzufall', 'Schliesse das Testfenster. Klicke **random weights**, trainiere und teste wie zuvor. Wiederhole dies mit neuen Zufallsgewichten. Verändere Daten und Trainingseinstellungen nicht.', [
          question('q-startzufall', 'Vergleiche die beiden neuen Ergebnisse mit deinen Durchläufen von {{ref:t-startgleich}}.', [grid('Zwei Durchläufe mit Zufallsgewichten:', ['weights [A, B, Bias-Knoten]', 'cost', 'Entscheidungen 00/01/10/11'], [['1', '1'], ['2', '2']]), area('Vergleich:', 4)], 'Unterschiedliche Startgewichte und Sample-Reihenfolgen können zu unterschiedlichen Endgewichten führen. Bei dieser einfachen AND-Aufgabe sind die Trainingsergebnisse oft ähnlich gut und liefern dieselben Entscheidungen. Das ist weder bei jedem Lauf noch für grössere Aufgaben garantiert.'),
        ]),
      ],
    },
    {
      id: 'kap-learning-rate',
      title: 'Learning Rate und Momentum vergleichen',
      time: '17 min',
      blocks: [
        task('t-learning-rate', 'Schliesse das Testfenster mit **close** und setze die weights wieder auf `[[[0, 0, 0]]]`. Stelle momentum auf 0, wähle sample 4 und klicke mit learning rate `0.1` einmal auf **train current sample**. Setze die weights erneut auf null und wiederhole denselben Schritt mit learning rate `1`.', [
          question('q-learning-rate', 'Vergleiche jeweils die Veränderung des weights von A. Was unterscheidet die beiden Schritte?', [area()], 'Bei learning rate 0.1 beträgt die Änderung 0.0125, bei 1 beträgt sie 0.125. Der zweite Schritt ist zehnmal so gross. Eine grössere learning rate bedeutet aber nicht grundsätzlich besseres oder stabileres Training.'),
        ]),
        task('t-learning-rate-epochen', 'Setze die weights erneut auf null und trainiere alle vier AND-samples mit momentum 0 und learning rate 0.1 für 100 epochs. Schliesse den Trainingsgraphen mit **close** und notiere nach **test with train data** den cost. Schliesse das Testfenster, setze die weights wieder auf null und wiederhole Training und Test mit learning rate 1; schliesse den Graphen auch diesmal mit **close**.', [
          question('q-learning-rate-epochen', 'Vergleiche die cost-Werte und Entscheidungen. Was wurde verändert und was blieb gleich?', [grid('Vergleich:', ['cost', 'Entscheidungen 00/01/10/11'], [['01', 'learning rate 0.1'], ['1', 'learning rate 1']]), area('Deutung:')], 'Daten, Architektur, Startgewichte, momentum und Zahl der Epochen blieben gleich. Die learning rate verändert die Schrittgrösse; die Reihenfolge wird zusätzlich zufällig gemischt. Der grössere Wert lernt hier oft schneller, garantiert aber nicht allgemein das bessere oder stabilere Ergebnis.'),
        ]),
        text('**Momentum** berücksichtigt neben dem aktuellen Schritt auch die vorherige Gewichtsänderung. Es kann gleichgerichtete Schritte verstärken, bei wechselnder Richtung aber auch über ein günstiges Ergebnis hinausführen.'),
        task('t-momentum', 'Schliesse das Testfenster. Vergleiche momentum 0 und 0.8: Setze für jeden Lauf die weights auf `[[[0, 0, 0]]]`, stelle learning rate 0.3 und epochs 100 ein und trainiere. Schliesse den Trainingsgraphen mit **close** und prüfe mit **test with train data**. Notiere cost und Entscheidungen und schliesse das Testfenster mit **close**, bevor du den zweiten Lauf beginnst.', [
          question('q-momentum', 'Welche Einstellung wurde geändert? Vergleiche die Ergebnisse und erkläre, warum ein einzelner Vergleich noch keine allgemeingültige Rangfolge beweist.', [grid('Vergleich:', ['cost', 'Entscheidungen 00/01/10/11'], [['0', 'momentum 0'], ['08', 'momentum 0.8']]), area('Deutung:')], 'Momentum verändert, wie stark die vorige Gewichtsänderung den neuen Schritt beeinflusst. Die Ergebnisse können sich unterscheiden; zudem wird die Reihenfolge der samples zufällig gemischt. Ein einzelner Versuch belegt nicht, dass eine Einstellung immer besser ist.'),
        ]),
      ],
    },
    {
      id: 'kap-abschluss',
      title: 'Abschluss',
      time: '5 min',
      assessment: true,
      blocks: [
        task('t-abschluss', 'Erkläre in eigenen Worten:', [
          question('q-output-target', 'Welche Rolle spielen output und target bei einem Trainingsschritt?', [area()], 'Der output ist die aktuelle Netzantwort, das target der gewünschte Wert. Aus ihrer Abweichung wird bestimmt, wie die weights angepasst werden sollen.'),
          question('q-backpropagation', 'Was macht [[backpropagation]] – ohne die Rechnung im Detail herzuleiten?', [area()], 'Sie bestimmt aus der Abweichung und der Wirkung der Verbindungen, in welche Richtung und wie stark die weights für dieses Beispiel angepasst werden. Die learning rate bestimmt die Schrittgrösse mit.'),
          question('q-mehrere-samples', 'Warum genügt es nicht, nur ein einziges sample immer wieder zu trainieren?', [area()], 'Die gemeinsamen weights können sich dabei so verändern, dass andere Beispiele schlechter beurteilt werden. Wiederholtes Training mit allen Beispielen soll weights finden, die insgesamt gut zu den targets passen.'),
        ]),
      ],
    },
    {
      id: 'kap-reihenfolge',
      title: 'Vertiefung: Trainingsreihenfolge',
      optional: true,
      blocks: [
        task('t-reihenfolge', 'Falls das Testfenster noch offen ist, schliesse es mit **close**. Stelle learning rate 0.3 und momentum 0 ein und setze die weights auf null. Wähle sample 4 und klicke zehnmal auf **train current sample**; wähle danach sample 1 und trainiere es zehnmal. Notiere beide outputs. Setze die weights erneut auf null und trainiere die beiden samples je zehnmal, diesmal abwechselnd.', [
          question('q-reihenfolge', 'Vergleiche die Ergebnisse. Wie kann die Reihenfolge einen Unterschied machen?', [area()], 'Die Ergebnisse können sich unterscheiden, obwohl jedes der beiden samples gleich oft trainiert wurde. Jeder Schritt beginnt mit den weights, die durch alle vorherigen Schritte entstanden sind; deshalb kann die Reihenfolge den Verlauf beeinflussen.'),
        ]),
        { type: 'hinweis', text: 'Dies ist ein Vergleich zweier Trainingsfolgen, kein vollständiges AND-Training: Die samples 2 und 3 werden dabei nicht trainiert.' },
      ],
    },
    {
      id: 'kap-smileys',
      title: 'Vertiefung: Training mit Smileys',
      optional: true,
      blocks: [
        text('Das Projekt **smileys** ist eine grössere eigenständige Klassifikationsaufgabe: 40 × 40 Pixel sind inputs, ein output beschreibt die Einschätzung von nicht glücklich (0) bis glücklich (1). Einige Beispiele sind training samples, andere test samples. Das Projekt lädt vortrainierte weights.'),
        task('t-smileys-vergleich', P(
          'Falls das Testfenster noch offen ist, schliesse es mit **close**. Wähle unter **Projects** das Projekt **smileys**. Stelle learning rate 0.3, momentum 0 und epochs 500 ein. Klicke **random weights**, dann **train**. Schliesse den Trainingsgraphen mit **close** und teste mit **test with train data**. Notiere cost und auffällige outputs. Schliesse das Fenster und teste mit **test with test data**; notiere auch hier cost und Auffälligkeiten.',
          'Schliesse das Testfenster. Wiederhole den gesamten Versuch mit **random weights** und denselben Einstellungen. Vergleiche beide Läufe; grössere Netze können länger trainieren.',
        ), [
          question('q-smileys-vergleich', 'Vergleiche Trainings- und Testresultate beider Läufe. Sind gute Trainingsergebnisse schon ein Beweis für gute Vorhersagen bei neuen Beispielen?', [grid('Zwei Smileys-Durchläufe:', ['training cost', 'test cost', 'Auffälligkeiten'], [['1', '1'], ['2', '2']]), area('Vergleich:', 4)], 'Die konkreten Ergebnisse variieren mit Startgewichten und Reihenfolge. Oft werden die training samples in beiden Läufen gut angepasst; die Ergebnisse bei test samples können sich stärker unterscheiden oder schlechter sein. Gute Trainingswerte allein belegen keine gute Generalisierung.'),
        ]),
      ],
    },
  ],
};
