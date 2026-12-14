const P = (...paragraphs) => paragraphs.join('\n\n');
const text = (value) => ({ type: 'text', text: value });
const merke = (value) => ({ type: 'merke', text: value });
const area = (label = '', rows = 3) => ({ kind: 'text', label, rows });
const table = (caption, head, rows) => ({ type: 'table', caption, head, rows });
const grid = (label, cols, rows) => ({
  kind: 'table',
  label,
  rowHeader: 'Fall',
  cols: cols.map((col, i) => ({ key: `c${i}`, label: col })),
  rows: rows.map(([id, label]) => ({ id, label })),
});
const cases = [['1', '1 · 00'], ['2', '2 · 01'], ['3', '3 · 10'], ['4', '4 · 11']];
const task = (id, value, questions) => ({ type: 'task', id, text: value, questions });
const question = (id, prompt, fields, solution, example = false) => ({ id, prompt, fields, solution: { text: solution, example } });

export default {
  id: 'hiddenlayers',
  label: 'AB4_hiddenlayers',
  shortTitle: 'AB4_hiddenlayers',
  brand: 'NN Playground',
  title: 'Wozu braucht ein Netz Hidden Layers?',
  subtitle: 'Die Grenzen eines Perceptrons experimentell untersuchen',
  appRoot: '../../',
  facts: [
    { label: 'Zeit', value: 'ca. 45 min + Vertiefungen' },
    { label: 'Niveau', value: '11./12. Klasse' },
    { label: 'Fokus', value: 'experimentieren · vergleichen · erklären' },
  ],
  leitfrage: 'Warum lässt sich eine Aufgabe mit einem einzelnen Neuron lösen, eine andere aber erst mit einer geeigneten zusätzlichen Schicht?',
  footer: 'NNPlayground · Arbeitsstand: erste Online-Version',
  intro: [
    { type: 'heading', text: 'Das kannst du nach diesem Arbeitsblatt' },
    { type: 'goals', items: [
      'Trainingsergebnisse eines Perceptrons für zwei einfache Aufgaben vergleichen.',
      'Zwischen Schwierigkeiten beim [[training]] und einer Architekturgrenze unterscheiden.',
      'Beschreiben, wie ein [[hidden-layer]] zusätzliche Zwischenergebnisse ermöglicht.',
      'Ein XOR-Netz mit hidden layer testen und seine Zwischenschritte untersuchen.',
    ] },
    { type: 'heading', text: 'Startklar' },
    text(P(
      'Öffne die [NNPlayground-App](app:) und dieses Arbeitsblatt nebeneinander. Ein anderes Arbeitsblatt ist nicht vorausgesetzt. Arbeite nach Möglichkeit zu zweit; wechselt euch beim Bedienen und Protokollieren ab.',
      'Deine Eingaben werden in diesem Browser gespeichert; sichere sie regelmässig über **Meine Daten**. Gib bei jeder Frage zuerst deine eigene Antwort ein. Danach kannst du die Musterlösung anzeigen und deine Antwort selbst einschätzen.',
      'Ein [[sample]] ist hier ein Beispiel mit zwei inputs A und B und einem gewünschten Ergebnis ([[target]]). Das Netz berechnet einen [[output]] zwischen 0 und 1. Wir interpretieren einen output unter 0.5 als Entscheidung 0 und einen output ab 0.5 als Entscheidung 1.',
      'Beim training werden die [[weights]] verändert, damit die outputs zu den targets passen. Die [[architecture]] bestimmt dagegen, welche Schichten und Verbindungen das Netz überhaupt besitzt.',
      'Nach einem Training schliesst du den Trainingsgraphen mit **close**, bevor du unter **Testing** die Ergebnisse prüfst. Auch das Ergebnisfenster schliesst du mit **close**, bevor du weiterarbeitest.',
    )),
    { type: 'profile' },
  ],
  chapters: [
    {
      id: 'kap-and',
      title: 'Eine einfache Aufgabe: AND',
      time: '8 min',
      blocks: [
        task('t-and-einrichten', P(
          'Wähle unter **Projects** das Projekt **perceptron**. Es hat zwei input-Neuronen und ein output-Neuron, aber keinen hidden layer: ein einfaches Perceptron. In der Data-Tabelle stehen vier samples. Die targets beschreiben **AND**: Nur wenn A und B beide 1 sind, ist das target 1.',
          'Setze über **Weights → edit or load weights via JSON** alle weights auf null: `[[[0, 0, 0]]]`. Bestätige mit **set weights**. Das letzte weight gehört zur Verbindung vom [[bias|Bias-Knoten]], dessen Wert immer 1 ist.',
        )),
        table('Die AND-Regel', ['Sample', 'A = i1', 'B = i2', 'AND target'], [['1', '0', '0', '0'], ['2', '0', '1', '0'], ['3', '1', '0', '0'], ['4', '1', '1', '1']]),
        task('t-and-trainieren', 'Stelle **learning rate** auf `0.3`, **momentum** auf `0` und **epochs** auf `1000`. Alle vier samples müssen in der Spalte **train?** markiert sein. Klicke **train** und teste anschliessend mit **test with train data**.', [
          question('q-and-trainieren', 'Notiere für alle vier Fälle output und Entscheidung. Hat das Netz AND gelernt – bezogen auf diese vier möglichen Kombinationen?', [grid('AND-Ergebnisse:', ['output', 'Entscheidung'], cases), area('Fazit:', 2)], 'In einem typischen Durchlauf liegen die outputs ungefähr bei 0.00, 0.11, 0.11 und 0.87. Die Entscheidungen sind 0, 0, 0 und 1 und passen damit zu allen vier AND-Fällen. Die genauen Zahlen können wegen der Trainingsreihenfolge leicht variieren.', true),
        ]),
      ],
    },
    {
      id: 'kap-xor-perceptron',
      title: 'Dieselbe Architektur für XOR',
      time: '12 min',
      blocks: [
        text('**XOR** bedeutet «entweder A oder B»: Das gewünschte Ergebnis ist 1, wenn genau einer der beiden inputs 1 ist.'),
        table('AND und XOR im Vergleich', ['A', 'B', 'AND target', 'XOR target'], [['0', '0', '0', '0'], ['0', '1', '0', '1'], ['1', '0', '0', '1'], ['1', '1', '1', '0']]),
        task('t-xor-einrichten', 'Lade unter **Projects** das Projekt **XOR**. Es enthält bereits die vier XOR-targets. Reduziere unter **Network architecture** die Zahl der **Layers** von 3 auf 2. Kontrolliere: Zwei inputs führen ohne hidden layer zu einem output-Neuron; alle vier samples sind training samples.'),
        task('t-xor-versuche', P(
          'Stelle **learning rate = 0.3**, **momentum = 0** und **epochs = 3000** ein. Klicke **random weights**, dann **train** und anschliessend **test with train data**. Notiere für jeden Fall output, target und Entscheidung.',
          'Setze die weights mit **random weights** erneut zurück und wiederhole den Versuch noch einmal. Begrenze dich auf diese beiden Durchläufe.',
        ), [
          question('q-xor-versuche', 'Gibt es einen Durchlauf, der alle vier XOR-Fälle gleichzeitig richtig entscheidet?', [grid('Erster Durchlauf:', ['target', 'output', 'Entscheidung'], cases), grid('Zweiter Durchlauf:', ['target', 'output', 'Entscheidung'], cases), area('Fazit:', 2)], 'Nein. Die konkreten outputs können zwischen den Durchläufen variieren, aber ein einzelnes Perceptron kann die vier XOR-Fälle nicht alle gleichzeitig korrekt klassifizieren. Häufig liegen outputs nahe bei 0.5. Die Darstellung ist gerundet: Liegt ein angezeigter output bei 0.50, prüfe die Entscheidung anhand der farbigen Fehleranzeige oder fahre in der network visualisation über das output-Neuron, um einen genaueren Wert zu sehen.'),
        ]),
        task('t-fehlversuche', 'Ein Mitschüler sagt: «Nach zwei Fehlversuchen ist bewiesen, dass XOR unmöglich ist.»', [
          question('q-fehlversuche', 'Stimmst du zu? Was zeigen eure Experimente sicher, und welche Erklärung könnte es für das Scheitern geben?', [area('', 4)], 'Zwei Fehlversuche allein beweisen keine Unmöglichkeit. Sie zeigen, dass diese Trainingsversuche keine passende Lösung gefunden haben. Grundsätzlich könnte ein Scheitern am Training oder an der Architektur liegen. Für XOR gilt tatsächlich eine Architekturgrenze des einzelnen Perceptrons; eine Begründung dafür bietet die optionale Vertiefung.'),
        ]),
      ],
    },
    {
      id: 'kap-hidden',
      title: 'Eine Schicht hinzufügen',
      time: '12 min',
      blocks: [
        text('Ein [[hidden-layer]] liegt zwischen input und output. Seine Neuronen erzeugen Zwischenergebnisse aus denselben inputs. Das output-Neuron kann diese Zwischenergebnisse anschliessend gemeinsam auswerten.'),
        task('t-hidden-trainieren', P(
          'Erhöhe unter **Network architecture** die Zahl der **Layers** wieder auf 3. Stelle die **Hidden layer size** auf 2. Die inputs und die XOR-targets bleiben unverändert. Kontrolliere die Architektur: 2 inputs → 2 hidden-Neuronen → 1 output-Neuron.',
          'Stelle **learning rate = 0.3**, **momentum = 0** und **epochs = 5000** ein. Klicke **random weights**, **train** und danach **test with train data**. Notiere die vier outputs und Entscheidungen.',
        ), [
          question('q-hidden-trainieren', 'Gelingt XOR jetzt für alle vier Fälle? Falls nicht, wiederhole das Training einmal mit neuen Zufallsgewichten.', [grid('XOR mit hidden layer:', ['output', 'Entscheidung'], cases), area('Fazit:', 2)], 'Mit dieser Architektur können alle vier XOR-Fälle richtig entschieden werden. Ein möglicher erfolgreicher Durchlauf ergibt beispielsweise outputs nahe bei 0, 1, 1 und 0. Das Training findet aber nicht bei jedem Startgewicht eine solche Lösung; ein misslungener Durchlauf widerlegt die Möglichkeit nicht.', true),
        ]),
        task('t-hidden-werte', P(
          'Auch wenn dein Training XOR noch nicht gelöst hat, kannst du eine passende Lösung untersuchen: Gib über **edit or load weights via JSON** das folgende Weight-Set ein und bestätige mit **set weights**:',
          '`[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]`',
          'Wähle nacheinander die vier samples. Lies in der network visualisation die beiden hidden-Aktivierungen und den output ab.',
        ), [
          {
            id: 'q-hidden-werte',
            prompt: 'Welche Entscheidungen entstehen?',
            fields: [grid('Zwischenwerte und output:', ['hidden 1', 'hidden 2', 'output', 'Entscheidung'], cases)],
            solution: {
              text: 'Ungefähr ergeben sich die folgenden Werte. Alle vier Entscheidungen stimmen mit XOR überein; die Werte sind gerundet.',
              blocks: [table('', ['Fall', 'hidden 1', 'hidden 2', 'output', 'Entscheidung'], [['1 · 00', '0.05', '1.00', '0.06', '0'], ['2 · 01', '0.95', '0.95', '0.92', '1'], ['3 · 10', '0.95', '0.95', '0.92', '1'], ['4 · 11', '1.00', '0.05', '0.06', '0']])],
            },
          },
        ]),
      ],
    },
    {
      id: 'kap-zwischenwerte',
      title: 'Was leisten die Zwischenwerte?',
      time: '8 min',
      blocks: [
        task('t-zwischenwerte', 'Betrachte die beiden hidden-Neuronen in der Tabelle aus {{ref:t-hidden-werte}}. Werte über 0.5 bezeichnen wir hier als «aktiv».', [
          question('q-hidden-einzeln', 'Wann ist hidden 1 aktiv? Wann ist hidden 2 aktiv?', [area()], 'Hidden 1 ist aktiv, sobald mindestens ein input 1 ist (entspricht OR). Hidden 2 ist aktiv, ausser wenn beide inputs 1 sind (entspricht NAND, also NOT AND).'),
          question('q-hidden-zusammen', 'Bei welchen Fällen sind beide hidden-Neuronen aktiv? Wie passt das zum output?', [area()], 'Bei 01 und 10 sind beide aktiv. Genau dort ist auch der output hoch: Das output-Neuron verbindet die beiden Zwischenergebnisse hier ungefähr wie AND. Die Neuronen liefern dabei stetige Werte, nicht exakt 0 und 1.'),
        ]),
        task('t-architektur-vergleich', 'Vergleiche die beiden Architekturen.', [
          question('q-architektur-vergleich', 'Was wurde verändert, was ist gleich geblieben? Warum zeigt das feste Weight-Set mehr als nur einen erfolgreichen Trainingsversuch?', [area('', 4)], 'Die zwei inputs, das XOR-target und die vier Beispiele blieben gleich; hinzugekommen sind zwei hidden-Neuronen und ihre Verbindungen. Das feste Weight-Set zeigt durch direktes Überprüfen aller vier Fälle, dass diese Architektur XOR darstellen kann – unabhängig davon, ob ein bestimmter Trainingsversuch die Gewichte selbst findet.'),
        ]),
        merke('Ein hidden layer ermöglicht zusätzliche Zwischenergebnisse. Ob eine Aufgabe lösbar ist, hängt von der Architektur ab; ob ein Training eine mögliche Lösung findet, zusätzlich von Training und Startgewichten.'),
      ],
    },
    {
      id: 'kap-abschluss',
      title: 'Abschluss',
      time: '5 min',
      assessment: true,
      blocks: [
        task('t-abschluss', 'Beantworte kurz:', [
          question('q-grenze', 'Warum beweisen einige misslungene Trainingsversuche allein noch keine Architekturgrenze?', [area()], 'Vielleicht wurde eine vorhandene Lösung bei diesen Startgewichten oder Trainingseinstellungen nicht gefunden. Aus wenigen Versuchen kann man nicht schliessen, dass es überhaupt keine passenden weights gibt.'),
          question('q-architektur', 'Was unterscheidet die XOR-Aufgabe mit einem Perceptron von der mit zwei hidden-Neuronen?', [area()], 'Ein einzelnes Perceptron kann XOR nicht korrekt darstellen. Eine geeignete Schicht mit zwei hidden-Neuronen ermöglicht die Darstellung, wie das getestete Weight-Set zeigt. Erfolgreiches Training ist damit aber nicht automatisch garantiert.'),
        ]),
      ],
    },
    {
      id: 'kap-geometrie',
      title: 'Vertiefung: XOR geometrisch verstehen',
      optional: true,
      blocks: [
        {
          type: 'task',
          id: 't-geometrie',
          text: 'Zeichne auf Papier ein Koordinatensystem wie in {{fig:abb-koordinaten}}: A auf der waagrechten, B auf der senkrechten Achse. Trage die vier Punkte 00, 01, 10 und 11 ein. Markiere die XOR-Fälle mit target 1 in einer Farbe und die mit target 0 in einer anderen.',
          media: [{ type: 'figure', id: 'abb-koordinaten', src: 'img/xor-koordinaten.svg', alt: 'Leeres Koordinatensystem mit A auf der waagrechten und B auf der senkrechten Achse; beide Achsen sind bei 0 und 1 beschriftet.', caption: 'Koordinatensystem für die vier Input-Kombinationen.', width: 55 }],
          questions: [
            question('q-geometrie', 'Versuche, die beiden Klassen mit einer einzigen geraden Linie zu trennen. Wieso gelingt das nicht?', [area()], 'Die beiden Punkte jeder Klasse liegen sich diagonal gegenüber. Keine einzige Gerade kann die beiden XOR-Klassen vollständig trennen.'),
          ],
        },
        task('t-linear', P(
          'Ein Perceptron berechnet vor der Sigmoidfunktion eine gewichtete Summe `z = A × wA + B × wB + wBK`. Der Bias-Knoten hat den festen Wert 1.',
          'Wenn wA und wB nicht beide 0 sind, ist die Grenze `z = 0` im A-B-Koordinatensystem eine Gerade; auf einer Seite entscheidet das Neuron 0, auf der anderen 1. Sind beide weights 0, entscheidet es für alle inputs gleich.',
        ), [
          question('q-linear', 'Verbinde diese Beobachtung mit {{ref:t-geometrie}}. Warum kann kein Weight-Set eines einzelnen Perceptrons XOR lösen?', [area()], 'Bei der Entscheidungsschwelle 0.5 braucht ein einzelnes Perceptron eine lineare Trennung der Klassen. XOR ist nicht linear trennbar; deshalb kann kein Weight-Set für diese Architektur alle vier Fälle korrekt entscheiden.'),
        ]),
      ],
    },
  ],
};
