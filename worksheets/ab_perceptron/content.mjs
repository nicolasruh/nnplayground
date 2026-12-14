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
const cases = [['1', '1 · 00'], ['2', '2 · 01'], ['3', '3 · 10'], ['4', '4 · 11']];
const task = (id, value, questions) => ({ type: 'task', id, text: value, questions });
const question = (id, prompt, fields, solution, check) => ({ id, prompt, fields, solution: { text: solution }, check });

export default {
  id: 'perceptron-weights',
  label: 'AB2_perceptron',
  shortTitle: 'AB2_perceptron',
  brand: 'NN Playground',
  title: 'Wie entscheidet ein Neuron?',
  subtitle: 'Gewichte, Bias-Knoten und Aktivierungsfunktion im Perceptron',
  appRoot: '../../',
  sigmoidExplorer: true,
  facts: [
    { label: 'Zeit', value: 'ca. 45 min + Vertiefungen' },
    { label: 'Niveau', value: '11./12. Klasse' },
    { label: 'Fokus', value: 'berechnen · beobachten · selbst einstellen' },
  ],
  leitfrage: 'Wie erzeugen weights und ein Bias-Knoten aus zwei inputs eine Entscheidung?',
  footer: 'NNPlayground · Arbeitsstand: erste Online-Version',
  intro: [
    { type: 'heading', text: 'Das kannst du nach diesem Arbeitsblatt' },
    { type: 'goals', items: [
      'Den [[output]] eines Neurons aus seinen [[input|inputs]], [[weights]] und dem [[bias|Bias-Knoten]] nachvollziehen.',
      'Gewichtete Summen berechnen und den output an der Sigmoid-Kurve ablesen.',
      'Weights für AND und OR finden und die Wirkung des Bias-Knotens erklären.',
    ] },
    { type: 'heading', text: 'Startklar' },
    text(P(
      'Öffne die [NNPlayground-App](app:) und dieses Arbeitsblatt nebeneinander. Du kannst direkt mit diesem Blatt anfangen; ein anderes Arbeitsblatt ist nicht vorausgesetzt.',
      'Arbeite nach Möglichkeit zu zweit. Wechselt euch beim Bedienen und Protokollieren ab. Deine Eingaben werden in diesem Browser gespeichert; sichere sie regelmässig über **Meine Daten**.',
      'Gib bei jeder Frage zuerst deine eigene Antwort ein. Danach kannst du die Musterlösung anzeigen und deine Antwort selbst einschätzen.',
    )),
    { type: 'profile' },
  ],
  chapters: [
    {
      id: 'kap-berechnung',
      title: 'Wie berechnet ein Neuron seinen Output?',
      time: '8 min',
      blocks: [
        text(P(
          'Wähle in der App ganz oben unter **Projects** das Projekt **perceptron**. Es lädt direkt. Unter **Data** siehst du vier Zeilen: Jedes [[sample]] ist ein Beispiel mit zwei inputs und einem gewünschten Ergebnis ([[target]]).',
          'Wir nennen die inputs **A = i1** und **B = i2**. In der **network visualisation** unten führen beide direkt zu einem output-Neuron – ohne hidden layer. Klicke in der Data-Tabelle auf eine Zeile, um dieses sample anzuzeigen.',
          'Das Neuron multipliziert jeden input mit seinem weight und addiert die Beiträge. Zusätzlich gibt es einen [[bias|Bias-Knoten]] (bias node): Er hat immer den Wert 1 und ist über ein eigenes weight mit dem output-Neuron verbunden. Dieses weight nennen wir wBK.',
          'Ein Bias-Knoten ist ein Bestandteil des Netzes. Er ist nicht dasselbe wie ein Bias im Sinne einer systematischen Verzerrung der Ergebnisse eines Modells.',
          '**Gewichtete Summe:** z = A × wA + B × wB + 1 × wBK',
          'Die Sigmoid-Aktivierungsfunktion bildet z auf einen [[output]] zwischen 0 und 1 ab. Für unsere binäre Entscheidung gilt: output unter 0.5 = 0, output ab 0.5 = 1. Bei z = 0 ist der output genau 0.5. Für unsere Weight-Sets vermeiden wir diesen Grenzfall.',
        )),
        { type: 'figure', id: 'abb-sigmoid', src: 'img/sigmoid.svg', alt: 'S-förmige Sigmoidkurve: bei z gleich minus zwei ungefähr 0.12, bei null 0.5 und bei zwei ungefähr 0.88.', caption: 'Sigmoid function: Die gewichtete Summe z wird in einen output zwischen 0 und 1 umgewandelt.', width: 75 },
        task('t-sigmoid', 'Lies die Werte in {{fig:abb-sigmoid}} ab. Runde auf eine Nachkommastelle; du musst die Funktion nicht von Hand berechnen.', [
          question('q-sigmoid', 'Welche outputs ergeben sich für z = −2, 0 und +2?', [line('Outputs in dieser Reihenfolge:')], 'Ungefähr 0.1, 0.5 und 0.9.', { type: 'numbers', values: [0.1, 0.5, 0.9], ordered: true, hint: 'Lies die Werte an der senkrechten Achse ab und runde auf eine Nachkommastelle.' }),
        ]),
        task('t-weights-setzen', P(
          'Stelle ein erstes Weight-Set ein: Klicke unter **Weights** auf **edit or load weights via JSON**. Ersetze den gesamten Text durch `[[[0, -4, 2]]]` und bestätige mit **set weights**.',
          'Die drei Zahlen sind die weights der Verbindungen von A, B und dem Bias-Knoten zum output-Neuron – in dieser Reihenfolge. Die eckigen Klammern gehören zum Format. Wir trainieren das Netz vorerst nicht.',
        )),
        { type: 'figure', id: 'abb-perceptron', src: 'img/perceptron.svg', alt: 'Inputs A und B sowie der Bias-Knoten mit dem festen Wert 1 führen mit den weights 0, minus 4 und plus 2 zum output-Neuron.', caption: 'Das eingestellte Perceptron: Jede Verbindung hat ihr eigenes weight.', width: 75 },
        task('t-erster-fall', P(
          'Klicke in der Data-Tabelle auf **sample 1**: A = 0, B = 0. Damit ist z = 0 × 0 + 0 × (−4) + 1 × 2 = 2.',
          'Öffne das [Sigmoid-Schaubild](sigmoid:). Bewege die Maus im Graphen oder den Schieberegler auf z = 2 und lies den output an der y-Achse ab.',
        ), [
          question('q-erster-fall', 'Lies den output im Graphen ab und vergleiche ihn mit dem output-Neuron in der network visualisation.', [line('Graph / Visualisierung:')], 'Der output beträgt ungefähr 0.88, auf eine Nachkommastelle gerundet 0.9.'),
        ]),
      ],
    },
    {
      id: 'kap-lesen',
      title: 'Die Network Visualisation lesen',
      time: '10 min',
      blocks: [
        text('Die Zahlen an den Linien zeigen die weights; falls sie nicht angezeigt werden, fahre mit der Maus über die Verbindung. Fahre über das output-Neuron, um die Berechnung einschliesslich gewichteter Summe zu sehen.'),
        task('t-zweiter-fall', 'Wähle sample 2: A = 0, B = 1. Berechne die Summe und prüfe sie in der Visualisierung und im [Sigmoid-Schaubild](sigmoid:).', [
          question('q-zweiter-fall', 'Wie gross sind z und output? Warum ist der output kleiner als bei sample 1?', [area('Rechnung und Erklärung:')], 'z = 0 × 0 + 1 × (−4) + 2 = −2; output ≈ 0.12. Der aktive input B trägt wegen seines negativen weights −4 zur Summe bei.'),
        ]),
        task('t-weitere-faelle', 'Berechne zuerst die gewichteten Summen für samples 3 und 4. Lies die outputs im [Sigmoid-Schaubild](sigmoid:) ab und vergleiche erst danach mit den beiden samples in der App.', [
          question('q-weitere-faelle', 'Trage Summe und output ein.', [grid('Werte für sample 3 und 4:', ['z', 'output Graph', 'output App'], [['3', '3 · 10'], ['4', '4 · 11']])], 'Sample 3: z = 2, output ≈ 0.9 (App ≈ 0.88). Sample 4: z = −2, output ≈ 0.1 (App ≈ 0.12).'),
        ]),
        task('t-not', 'Vergleiche alle vier Fälle.', [
          question('q-not', 'Welcher input beeinflusst den output? Welche Regel beschreibt die Entscheidung?', [area()], 'Nur B beeinflusst den output, weil das weight von A null ist. B = 0 ergibt 1, B = 1 ergibt 0: Das Netz führt NOT B aus.'),
        ]),
        merke('Ein positives weight erhöht, ein negatives weight verringert die Summe, wenn der zugehörige input steigt. Ein weight von 0 unterbindet seinen Einfluss. Der Bias-Knoten trägt über sein weight einen festen Wert zur Summe bei.'),
      ],
    },
    {
      id: 'kap-and',
      title: 'Ein Perceptron für AND programmieren',
      time: '12 min',
      blocks: [
        text('AND bedeutet «A und B»: Das gewünschte Ergebnis ist nur dann 1, wenn beide inputs 1 sind. Die vorhandenen targets des Projekts beschreiben bereits diese Regel.'),
        table('Die AND-Regel', ['A (i1)', 'B (i2)', 'AND target'], [['0', '0', '0'], ['0', '1', '0'], ['1', '0', '0'], ['1', '1', '1']]),
        task('t-and-finden', P(
          'Finde möglichst einfache ganzzahlige weights für AND. Wähle zwei positive input-weights und ein negatives weight für die Verbindung vom Bias-Knoten, sodass nur bei A = 1 und B = 1 eine positive Summe entsteht.',
          'Hilfe, falls du nicht weiterkommst: Beginne mit wA = 4 und wB = 4. Wie negativ muss das weight vom Bias-Knoten sein, damit ein einzelner input nicht genügt, zwei inputs zusammen aber schon? Im [Sigmoid-Schaubild](sigmoid:) kannst du die outputs überprüfen.',
        ), [
          question('q-and-weights', 'Notiere dein Weight-Set und die vier gewichteten Summen.', [line('wA, wB, wBK:'), grid('Summen:', ['z'], cases)], 'Beispiel: [4, 4, −6]. Die Summen sind −6, −2, −2 und +2. Auch andere Weight-Sets sind möglich.'),
        ]),
        task('t-and-testen', 'Stelle deine weights wie zuvor über **edit or load weights via JSON** ein. Beispiel für das Format: `[[[4, 4, -6]]]`. Bestätige mit **set weights**, wähle nacheinander alle vier samples und prüfe die outputs.', [
          question('q-and-testen', 'Trage die outputs und die jeweilige Entscheidung (0 oder 1) ein.', [grid('Vergleich aller vier Fälle:', ['output', 'Entscheidung'], cases)], 'Für [4, 4, −6] ungefähr: 0.00 → 0, 0.12 → 0, 0.12 → 0, 0.88 → 1. Andere passende Weight-Sets ergeben andere outputs.'),
        ]),
        merke('Bei AND reicht keiner der beiden positiven input-Beiträge allein, um den negativen Beitrag des Bias-Knotens auszugleichen. Beide zusammen ergeben eine positive Summe.'),
      ],
    },
    {
      id: 'kap-or',
      title: 'Mit dem Bias-Knoten aus AND ein OR machen',
      time: '10 min',
      blocks: [
        text('OR bedeutet «A oder B oder beide»: Das gewünschte Ergebnis ist 1, sobald mindestens ein input 1 ist.'),
        table('Die OR-Regel', ['A (i1)', 'B (i2)', 'OR target'], [['0', '0', '0'], ['0', '1', '1'], ['1', '0', '1'], ['1', '1', '1']]),
        task('t-or', 'Verändere an deinem AND-Netz nur das weight der Verbindung vom Bias-Knoten, sodass es OR ausführt. Stelle das neue Weight-Set ein und überprüfe alle vier samples.', [
          question('q-or', 'Welches weight für die Verbindung vom Bias-Knoten hast du gewählt? Welche outputs und Entscheidungen entstehen?', [line('Weight-Set [wA, wB, wBK]:'), grid('Vier Fälle:', ['output', 'Entscheidung'], cases)], 'Aus [4, 4, −6] wird beispielsweise [4, 4, −2]. Die outputs sind ungefähr 0.12, 0.88, 0.88 und 1.00; die Entscheidungen sind 0, 1, 1, 1.'),
          question('q-bias', 'Erkläre anhand von AND und OR, wie das weight vom Bias-Knoten die Entscheidungsschwelle verschiebt.', [area()], 'Ein weniger negatives weight vom Bias-Knoten lässt schon einen aktiven input genügen. Beim stärker negativen weight für AND müssen beide inputs aktiv sein.'),
        ]),
        { type: 'hinweis', text: 'Die targets in der App beschreiben weiterhin AND, auch wenn dein Netz nun OR berechnet. Deshalb kann die App für OR-Fälle einen error anzeigen. Targets ändern den output nicht. Du kannst sie in der optionalen Vertiefung anpassen.' },
      ],
    },
    {
      id: 'kap-abschluss',
      title: 'Abschluss',
      time: '5 min',
      assessment: true,
      blocks: [
        task('t-abschluss', 'Halte die wichtigsten Erkenntnisse fest.', [
          question('q-zusammenfassung', 'Wie wirken positives, negatives und null Gewicht? Welche Rolle spielen Bias-Knoten und Sigmoidfunktion?', [area('', 4)], 'Bei steigendem input erhöht ein positives weight die Summe, ein negatives verringert sie; bei null gibt es keinen Einfluss. Der Bias-Knoten verschiebt über sein weight die Summe, die Sigmoidfunktion bildet sie auf einen output zwischen 0 und 1 ab.'),
          question('q-training', 'Bei grossen Netzen können wir nicht alle weights selbst einstellen. Welche Aufgabe muss das training übernehmen?', [area('', 2)], 'Es verändert die weights anhand der Abweichung zwischen output und target, um passende Vorhersagen zu erreichen.'),
        ]),
      ],
    },
    {
      id: 'kap-vertiefung-weights',
      title: 'Vertiefung: Andere Weights und Targets',
      optional: true,
      blocks: [
        task('t-zweites-and', 'Finde und überprüfe ein zweites ganzzahliges Weight-Set für AND.', [
          question('q-zweites-and', 'Bleiben die Entscheidungen gleich? Welche outputs liegen näher bei 0 und 1?', [area()], 'Zum Beispiel [2, 2, −3] statt [4, 4, −6]: Die Entscheidungen sind gleich, aber bei [4, 4, −6] liegen die outputs näher an 0 beziehungsweise 1.'),
        ]),
        task('t-or-targets', 'Setze dein OR-Weight-Set erneut ein. Klicke unter Data auf **edit in table**, ändere die targets bei 01 und 10 auf 1, benenne die Target-Spalte mit **label targets** in OR um und bestätige mit **set data**. Prüfe mit **test with train data**.', [
          question('q-or-targets', 'Welche targets stehen nun in der Tabelle? Hat das Ändern der targets die outputs verändert?', [area()], 'Die targets sind 0, 1, 1, 1. Die outputs bleiben unverändert, solange inputs, Architektur und weights gleich bleiben.'),
        ]),
      ],
    },
    {
      id: 'kap-mehrere-outputs',
      title: 'Vertiefung: AND und OR gleichzeitig',
      optional: true,
      blocks: [
        task('t-zwei-outputs', P(
          'Lade das Projekt **perceptron** erneut. Erhöhe unter **Network architecture** die **Output size** von 1 auf 2. Öffne **edit in table** und beschrifte über **label targets** die beiden Target-Spalten mit AND und OR.',
          'Trage für die vier samples die target-Paare [0, 0], [0, 1], [0, 1], [1, 1] ein und bestätige mit **set data**. Stelle anschliessend über **edit or load weights via JSON** die weights `[[[4, 4, -6], [4, 4, -2]]]` ein. Teste alle vier samples.',
        ), [
          question('q-zwei-outputs', 'Was verwenden die beiden Entscheidungen gemeinsam? Was hat jedes output-Neuron für sich?', [area()], 'Beide output-Neuronen verwenden dieselben inputs und denselben Bias-Knoten. Jedes besitzt eigene input-weights und ein eigenes weight für seine Verbindung vom Bias-Knoten.'),
        ]),
      ],
    },
    {
      id: 'kap-xor',
      title: 'Vertiefung: Vom Perceptron zum XOR-Netz',
      optional: true,
      blocks: [
        text('XOR bedeutet «entweder A oder B»: Nur wenn genau einer der inputs 1 ist, soll das Ergebnis 1 sein. Die vier targets sind 0, 1, 1, 0.'),
        task('t-xor-perceptron', 'Lade unter Projects das Projekt **XOR**. Reduziere unter Network architecture die Anzahl **Layers** von 3 auf 2, sodass kein hidden layer mehr vorhanden ist. Versuche, weights für XOR einzustellen.', [
          question('q-xor-perceptron', 'Notiere zwei Weight-Sets und die jeweils falsch beurteilten samples. Warum könnte das Netz Schwierigkeiten haben?', [area('', 4)], 'Kein einzelnes Perceptron kann alle vier XOR-Fälle gleichzeitig korrekt trennen: Die beiden Klassen liegen im A-B-Koordinatensystem diagonal gegenüber und sind nicht durch eine einzige Gerade trennbar.'),
        ]),
        task('t-xor-hidden', P(
          'Ergänze wieder einen hidden layer mit zwei Neuronen. Versuche, selbst weights zu finden. Hilfe: Die hidden-Neuronen könnten OR und NAND (NOT AND) ausführen.',
          'Falls nötig, gib dieses Weight-Set ein: `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]`. Prüfe alle vier samples.',
        ), [
          question('q-xor-hidden', 'Welche Aufgaben übernehmen die hidden-Neuronen und das output-Neuron?', [area()], 'Die hidden-Neuronen nähern OR und NAND an; das output-Neuron verbindet sie wie AND. Die outputs liegen ungefähr bei 0.1, 0.9, 0.9 und 0.1.'),
        ]),
        task('t-xor-training', 'Setze die weights mit **random weights** zurück. Wähle learning rate 0.3, momentum 0 und epochs 1000 und klicke **train**. Prüfe mit **test with train data**. Wiederhole den Versuch bei Bedarf.', [
          question('q-xor-training', 'Gelingt das Training jedes Mal? Sind die gelernten weights identisch mit dem vorgegebenen Set?', [area()], 'Die Ergebnisse hängen unter anderem von den Zufallsgewichten ab; auch erfolgreiche Durchläufe können unterschiedliche Weight-Sets ergeben.'),
        ]),
        merke('Ein einzelnes Perceptron kann XOR nicht abbilden; ein Netz mit einem geeigneten hidden layer hingegen schon.'),
      ],
    },
  ],
};
