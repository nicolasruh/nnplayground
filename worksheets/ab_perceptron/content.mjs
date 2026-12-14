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
    { label: 'Zeit', value: 'ca. 90 min + Vertiefungen' },
    { label: 'Niveau', value: '11./12. Klasse' },
    { label: 'Fokus', value: 'berechnen · beobachten · selbst einstellen' },
  ],
  leitfrage: 'Wie erzeugen weights und ein Bias-Knoten aus zwei inputs eine Entscheidung?',
  footer: 'NNPlayground · Arbeitsstand: überarbeitete Online-Version',
  intro: [
    { type: 'heading', text: 'Das kannst du nach diesem Arbeitsblatt' },
    { type: 'goals', items: [
      'Den [[output]] eines Neurons aus seinen [[input|inputs]], [[weights]] und dem [[bias|Bias-Knoten]] nachvollziehen.',
      'Gewichtete Summen berechnen und den output an der Sigmoid-Kurve ablesen.',
      'Weights für AND und OR finden und die Wirkung des Bias-Knotens erklären.',
      'Unterschiedliche Weight-Sets und ihren Einfluss auf die Entscheidungen vergleichen.',
      'Die Grenze eines Perceptrons für XOR erklären und ein XOR-Netz mit hidden layer untersuchen.',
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
        { type: 'hinweis', text: 'Die targets in der App beschreiben weiterhin AND, auch wenn dein Netz nun OR berechnet. Deshalb kann die App für OR-Fälle einen error anzeigen. Targets ändern den output nicht.' },
      ],
    },
    {
      id: 'kap-gewicht-staerke',
      title: 'Gleiche Entscheidung, andere Outputs',
      time: '8 min',
      blocks: [
        text('Verschiedene Weight-Sets können dieselben Entscheidungen erzeugen. Wir untersuchen nun getrennt die Entscheidung und den genauen output. Ein output nahe bei 0.5 liegt näher an der Entscheidungsschwelle; das ist hier keine Garantie für die Zuverlässigkeit einer Vorhersage.'),
        task('t-zweites-and', 'Vergleiche die beiden AND-Weight-Sets [2, 2, −3] und [4, 4, −6]. Berechne die Summen zunächst für sample 2 (01) und sample 4 (11). Lies die outputs im [Sigmoid-Schaubild](sigmoid:) ab und prüfe sie in der App. Die übrigen Zeilen kannst du bei Bedarf ergänzen.', [
          question('q-zweites-and', 'Bleiben die Entscheidungen gleich? Welche outputs liegen näher bei 0 und 1?', [area()], 'Beide Sets ergeben die Entscheidungen 0, 0, 0, 1. Bei [2, 2, −3] sind die Summen −3, −1, −1, 1; beim doppelten Set −6, −2, −2, 2. Die outputs des zweiten Sets liegen näher bei 0 beziehungsweise 1.'),
          question('q-and-vergleich-tabelle', 'Notiere Summen, outputs und Entscheidungen der beiden samples.', [grid('Set [2, 2, −3]:', ['Summe', 'output', 'Entscheidung'], cases), grid('Set [4, 4, −6]:', ['Summe', 'output', 'Entscheidung'], cases)], 'Für 01 und 11: Bei [2, 2, −3] sind die Summen −1 und 1, die outputs ungefähr 0.27 und 0.73. Bei [4, 4, −6] sind die Summen −2 und 2, die outputs ungefähr 0.12 und 0.88. Die Entscheidungen bleiben 0 und 1.'),
        ]),
        task('t-and-skalierung', 'Vergleiche die Summen der beiden Sets und die Stellung der outputs auf der Sigmoid-Kurve.', [
          question('q-and-skalierung', 'Was passiert hier beim Verdoppeln aller drei weights? Warum bleiben die Entscheidungen gleich?', [area()], 'Jede Summe wird verdoppelt, ihr Vorzeichen bleibt gleich. Die Sigmoidfunktion liefert deshalb weiterhin auf derselben Seite von 0.5 liegende outputs, aber weiter von 0.5 entfernt. Ein einzelnes weight allein zu verdoppeln hätte nicht unbedingt dieselbe Wirkung.'),
        ]),
      ],
    },
    {
      id: 'kap-input-vergleich',
      title: 'Inputs gezielt gewichten',
      time: '7 min',
      blocks: [
        text('Nun untersuchst du, wie sich unterschiedliche input-weights auswirken. Behalte die Entscheidungsschwelle von 0.5 und das weight vom Bias-Knoten bei −3.'),
        task('t-input-vorhersage', 'Betrachte das Set [6, 2, −3]. Berechne zuerst für sample 2 (01) und sample 3 (10) die gewichtete Summe und leite daraus die Entscheidung ab. Kontrolliere danach mit der App; die übrigen Zeilen sind freiwillig.', [
          question('q-input-vorhersage', 'Notiere Summe, output und Entscheidung. Welcher input bestimmt die Entscheidung?', [grid('Set [6, 2, −3]:', ['Summe', 'output', 'Entscheidung'], cases), area('Regel:')], 'Die Summen sind −3, −1, 3 und 5; die outputs ungefähr 0.05, 0.27, 0.95 und 0.99. Die Entscheidungen 0, 0, 1, 1 entsprechen A. B beeinflusst den output, verändert aber bei diesen vier samples die Entscheidung nicht.'),
        ]),
        task('t-input-tauschen', 'Vertausche nun die beiden input-weights: [2, 6, −3]. Sage zuerst voraus, was sich ändert. Prüfe danach die samples 2 und 3 in der App; die übrigen Zeilen sind freiwillig.', [
          question('q-input-tauschen', 'Notiere Summe, output und Entscheidung und vergleiche mit dem vorherigen Set.', [grid('Set [2, 6, −3]:', ['Summe', 'output', 'Entscheidung'], cases), area('Vergleich:')], 'Die Summen sind −3, 3, −1 und 5; die outputs ungefähr 0.05, 0.95, 0.27 und 0.99. Die Entscheidungen 0, 1, 0, 1 entsprechen B. Beim Vertauschen der input-weights tauschen die Fälle 01 und 10 ihre Ergebnisse.'),
        ]),
        task('t-input-begruenden', 'Vergleiche die beiden Experimente mit dem AND-Set [4, 4, −6].', [
          question('q-input-begruenden', 'Warum hat bei den neuen Sets jeweils ein input allein für die Entscheidung mehr Gewicht? Ist der andere input deshalb wirkungslos?', [area('', 4)], 'Der grössere Beitrag 6 übersteigt den festen Beitrag −3 bereits allein; der kleinere Beitrag 2 nicht. Beide weights sind aber ungleich null: Auch der kleinere input verändert die Summe und damit den output. Bei AND reicht dagegen keiner der beiden Beiträge allein.'),
        ]),
      ],
    },
    {
      id: 'kap-xor',
      title: 'Die Grenze des Perceptrons: XOR',
      time: '15 min',
      blocks: [
        text('XOR bedeutet «entweder A oder B»: Nur wenn genau einer der inputs 1 ist, soll das Ergebnis 1 sein. Die vier targets sind 0, 1, 1, 0.'),
        task('t-xor-perceptron', 'Lade unter Projects das Projekt **XOR**. Reduziere unter Network architecture die Anzahl **Layers** von 3 auf 2, sodass kein hidden layer mehr vorhanden ist. Versuche, weights für XOR einzustellen.', [
          question('q-xor-perceptron', 'Notiere zwei Weight-Sets und die jeweils falsch beurteilten samples. Warum könnte das Netz Schwierigkeiten haben?', [area('', 4)], 'Kein einzelnes Perceptron kann alle vier XOR-Fälle gleichzeitig korrekt trennen: Die beiden Klassen liegen im A-B-Koordinatensystem diagonal gegenüber und sind nicht durch eine einzige Gerade trennbar.'),
        ]),
        text('Beim training verändert die App die weights anhand der Abweichung vom target. Ein misslungenes Training allein beweist jedoch nicht, dass es keine passende Lösung gibt.'),
        task('t-xor-versuche', P(
          'Kontrolliere, dass alle vier XOR-samples als training samples markiert sind. Stelle **learning rate = 0.3**, **momentum = 0** und **epochs = 3000** ein. Klicke **random weights**, dann **train**. Schliesse den Trainingsgraphen mit **close**, teste mit **test with train data** und notiere die vier outputs und Entscheidungen.',
          'Schliesse das Testfenster mit **close**. Starte mit **random weights** ein zweites Mal und wiederhole Training und Test. Begrenze dich auf diese beiden Durchläufe.',
        ), [
          question('q-xor-versuche', 'Wie unterscheiden sich die Ergebnisse? Löst ein Durchlauf alle vier XOR-Fälle?', [grid('Erster Durchlauf:', ['output', 'Entscheidung'], cases), grid('Zweiter Durchlauf:', ['output', 'Entscheidung'], cases), area('Vergleich:', 3)], 'Die outputs können variieren, aber ein einzelnes Perceptron kann XOR nicht für alle vier Fälle gleichzeitig korrekt darstellen. Nahe 0.50 zeigt die gerundete Anzeige die Entscheidung nicht sicher: Fahre über das output-Neuron für einen genaueren Wert oder beachte die farbige Fehleranzeige.'),
          question('q-fehlversuche', 'Beweisen zwei misslungene Trainingsversuche bereits, dass es kein passendes Weight-Set gibt?', [area()], 'Nein. Möglicherweise hat das Training eine vorhandene Lösung nicht gefunden. Dass ein Perceptron XOR tatsächlich nicht darstellen kann, lässt sich geometrisch begründen; siehe die zusätzliche Geometrieaufgabe.'),
        ]),
        text('Die Unmöglichkeit lässt sich auch ohne Training zeigen. Für z = A × wA + B × wB + wBK gilt immer: z(00) + z(11) = z(01) + z(10).'),
        task('t-xor-nachweis', 'Bei der Schwelle 0.5 bedeutet Entscheidung 0 eine negative Summe z; Entscheidung 1 erfordert z grösser oder gleich 0.', [
          question('q-xor-nachweis', 'Welche Vorzeichen müssten die beiden Seiten der Gleichung für XOR haben? Warum ist das ein Widerspruch?', [area('', 4)], 'Für XOR müssten z(00) und z(11) negativ sein; ihre Summe wäre negativ. z(01) und z(10) müssten mindestens 0 sein; ihre Summe wäre mindestens 0. Beide Summen sind aber immer gleich. Deshalb kann kein Weight-Set des einzelnen Perceptrons XOR darstellen.'),
        ]),
      ],
    },
    {
      id: 'kap-xor-hidden',
      title: 'XOR mit einem Hidden Layer',
      time: '15 min',
      blocks: [
        task('t-xor-hidden', P(
          'Schliesse das Testfenster mit **close**. Ergänze wieder einen hidden layer: Stelle **Layers** auf 3 und **Hidden layer size** auf 2. Die vier XOR-samples bleiben gleich. Ein hidden layer erzeugt Zwischenwerte, die das output-Neuron auswertet.',
          'Versuche, die weights selbst einzustellen: Die beiden hidden-Neuronen könnten OR und NAND (NOT AND) ausführen, das output-Neuron könnte deren Ergebnisse wie AND verbinden. Du darfst dazu das Weight-Set `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]` über **edit or load weights via JSON** einsetzen.',
          'Alternativ kannst du trainieren: Stelle learning rate 0.3, momentum 0 und epochs 5000 ein, klicke **random weights** und **train**. Schliesse den Trainingsgraphen mit **close** und prüfe mit **test with train data**. Falls das Training keine Lösung findet, wiederhole es einmal oder verwende das vorgegebene Weight-Set.',
          'Notiere für alle vier samples die Entscheidungen sowie die beiden hidden-Werte und den output. Schliesse ein offenes Testfenster mit **close**, um die samples in der network visualisation auszuwählen.',
        ), [
          { id: 'q-xor-hidden-training', prompt: 'Löst dein Netz die vier XOR-Fälle? Hast du weights selbst eingestellt oder trainiert?', fields: [grid('Ergebnis:', ['output', 'Entscheidung'], cases), area('Fazit:', 2)], solution: { text: 'Ein mögliches erfolgreiches Netz liefert Entscheidungen 0, 1, 1, 0. Ein Training findet nicht immer eine Lösung; die outputs variieren.', example: true } },
          { id: 'q-xor-zwischenwerte', prompt: 'Notiere die Zwischenwerte und Entscheidungen deines Netzes.', fields: [grid('XOR mit zwei hidden-Neuronen:', ['hidden 1', 'hidden 2', 'output', 'Entscheidung'], cases)], solution: { example: true, text: 'Für das vorgegebene Weight-Set ergeben sich ungefähr die folgenden Werte. Bei anderen gelernten oder selbst gewählten weights können die Zwischenwerte anders sein.', blocks: [table('', ['Fall', 'hidden 1', 'hidden 2', 'output', 'Entscheidung'], [['1 · 00', '0.05', '1.00', '0.06', '0'], ['2 · 01', '0.95', '0.95', '0.92', '1'], ['3 · 10', '0.95', '0.95', '0.92', '1'], ['4 · 11', '1.00', '0.05', '0.06', '0']])] } },
          question('q-xor-hidden', 'Welche Zwischenwerte und Verbindungen tragen bei deinem Netz zur XOR-Entscheidung bei?', [area()], 'Beim vorgegebenen Set nähern die hidden-Neuronen OR und NAND an; das output-Neuron verbindet sie ungefähr wie AND. Andere erfolgreiche Weight-Sets können andere Zwischenwerte verwenden.'),
          question('q-xor-vergleich', 'Was blieb gegenüber dem Perceptron-Versuch gleich, was änderte sich? Was zeigt ein funktionierendes Weight-Set?', [area()], 'Inputs, targets und samples blieben gleich. Hinzu kamen zwei hidden-Neuronen und ihre Verbindungen. Ein funktionierendes Set zeigt, dass diese Architektur XOR darstellen kann, auch wenn ein Trainingsversuch keine Lösung findet.'),
        ]),
        merke('Ein einzelnes Perceptron kann XOR nicht abbilden; ein Netz mit einem geeigneten hidden layer hingegen schon.'),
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
          question('q-abschluss-xor', 'Warum kann ein einzelnes Perceptron XOR nicht darstellen? Was ermöglicht ein hidden layer?', [area('', 4)], 'Beim Perceptron müssen die Summen der XOR-Fälle die Beziehung z(00) + z(11) = z(01) + z(10) erfüllen; die für XOR benötigten Vorzeichen widersprechen dem. Ein hidden layer erzeugt zusätzliche Zwischenwerte, die das output-Neuron gemeinsam auswerten kann.'),
        ]),
      ],
    },
    {
      id: 'kap-xor-geometrie',
      title: 'Vertiefung: XOR geometrisch verstehen',
      optional: true,
      blocks: [
        { type: 'task', id: 't-xor-geometrie', text: 'Zeichne auf Papier ein Koordinatensystem wie in {{fig:abb-xor-koordinaten}}. Trage 00, 01, 10 und 11 ein und markiere die beiden XOR-Klassen unterschiedlich.', media: [{ type: 'figure', id: 'abb-xor-koordinaten', src: 'img/xor-koordinaten.svg', alt: 'Leeres Koordinatensystem mit A auf der waagrechten und B auf der senkrechten Achse; beide Achsen sind bei 0 und 1 beschriftet.', caption: 'Koordinatensystem für die vier Input-Kombinationen.', width: 55 }], questions: [
          question('q-xor-geometrie', 'Kann eine Gerade die beiden Klassen trennen?', [area()], 'Nein. Die Punkte jeder Klasse liegen sich diagonal gegenüber; keine einzelne Gerade trennt beide Klassen vollständig.'),
        ] },
        task('t-xor-linear', 'Bei einem Perceptron ist die Grenze z = 0 eine Gerade, sofern die beiden input-weights nicht beide null sind. Sind beide null, entscheidet das Netz für alle inputs gleich.', [
          question('q-xor-linear', 'Warum kann kein einzelnes Perceptron XOR lösen?', [area()], 'Die Entscheidungsschwelle 0.5 entspricht z = 0. Ein einzelnes Perceptron kann damit nur linear trennen oder immer gleich entscheiden. XOR ist nicht linear trennbar.'),
        ]),
        text('Ein hidden layer stellt dieselben inputs anders dar: Jedes sample erhält zwei hidden-Werte. Diese bilden einen Punkt in einem neuen Koordinatensystem. **PCA** (Principal Component Analysis) zeigt die Werte in neuen Richtungen: PC1 beschreibt die Richtung mit der grössten Streuung, PC2 eine weitere dazu senkrechte Richtung. Bei mehr als zwei hidden-Werten zeigt PCA 2D nur einen Ausschnitt; hier hat der hidden layer genau zwei Werte.'),
        task('t-xor-pca', P(
          'Lade das Projekt **XOR** neu. Es hat zwei inputs, zwei hidden-Neuronen und einen output. Setze unter **Weights** mit **edit or load weights via JSON** und **set weights** das Set `[[[6, 6, -3], [-6, -6, 9]], [[6, 6, -9]]]` ein.',
          'Öffne unter **Testing** die Ansicht **inspect hidden activations** und wähle **hidden 1** und **PCA 2D**. Die Nummern entsprechen den samples in der Data-Tabelle; die Füllfarbe kennzeichnet hier das target, nicht die Vorhersage. Fahre für weitere Informationen über einen Punkt. Vergleiche die Ansicht mit deiner Zeichnung der inputs.',
        ), [
          question('q-xor-pca', 'Welche samples liegen aufeinander? Kannst du die beiden XOR-Klassen in dieser Ansicht mit einer Geraden trennen? Was hat sich gegenüber dem Input-Raum verändert und welche Aufgabe übernimmt nun das output-Neuron?', [area('', 5)], 'Bei diesem Weight-Set liegen die samples 2 (01) und 3 (10) aufeinander: Sie haben dieselben beiden hidden-Werte. Ihre Klasse 1 lässt sich durch eine Gerade von den samples 1 (00) und 4 (11) mit Klasse 0 trennen. Der hidden layer hat die inputs nichtlinear in eine neue Darstellung überführt; das output-Neuron kann dort mit einer linearen Grenze entscheiden. Die PCA-Achsen sind Kombinationen der hidden-Werte, nicht die einzelnen Neuronen. Andere Weight-Sets können eine andere Anordnung erzeugen.'),
        ]),
        { type: 'hinweis', text: 'Überlappende Punkte und ihre Nummern können sich verdecken. Vergleiche gegebenenfalls die hidden-Werte der samples einzeln in der network visualisation. Die PCA-Ansicht wird für die Darstellung skaliert; achte auf die Trennbarkeit, nicht auf den optischen Abstand.' },
      ],
    },
    {
      id: 'kap-logische-funktionen',
      title: 'Vertiefung: Fünf logische Funktionen in einem Netz',
      optional: true,
      blocks: [
        text(P(
          'Digitale Computer verknüpfen Bits mit einfachen logischen Funktionen. Aus Kombinationen von AND, OR und NOT lassen sich beliebige boolesche Funktionen für endlich viele Eingaben zusammensetzen; Computer benötigen darüber hinaus unter anderem Speicher und Steuerung. Unser Netz untersucht fünf einzelne Funktionen, es ist kein vollständiger Computer.',
          'Wir trainieren ein gemeinsames Netz mit zwei inputs, vier hidden-Neuronen und fünf outputs. Jeder output soll eine eigene Funktion ausgeben: NOT A, NOT B, AND, OR oder XOR.',
        )),
        table('Die fünf Funktionen', ['A', 'B', 'NOT A', 'NOT B', 'AND', 'OR', 'XOR'], [['0', '0', '1', '1', '0', '0', '0'], ['0', '1', '1', '0', '0', '1', '1'], ['1', '0', '0', '1', '0', '1', '1'], ['1', '1', '0', '0', '1', '1', '0']]),
        task('t-logik-einrichten', P(
          'Lade das Projekt **XOR** neu. Stelle unter **Network architecture** die **Hidden layer size** auf 4 und die **Output size** auf 5. Die **Layers** bleiben auf 3. Die vier samples mit A und B bleiben erhalten.',
          'Klicke **edit in table** und beschrifte über **label targets** die fünf Target-Spalten in dieser Reihenfolge: NOT A, NOT B, AND, OR, XOR. Trage für jedes sample alle fünf targets aus der Tabelle ein, auch die erste Spalte. Kontrolliere, dass alle vier samples training samples sind, und bestätige mit **set data**.',
        )),
        task('t-logik-training', 'Stelle learning rate 0.3, momentum 0 und epochs 5000 ein. Klicke **random weights** und **train**. Schliesse den Trainingsgraphen mit **close**. Wähle nacheinander alle vier samples und lies die fünf outputs in der network visualisation ab. Interpretiere jeden output einzeln: unter 0.5 = 0, ab 0.5 = 1. Falls nicht alle Entscheidungen passen, trainiere weitere 5000 Epochen oder starte einmal mit neuen Zufallsgewichten.', [
          question('q-logik-training', 'Welche Entscheidungen liefert dein Netz für die fünf Funktionen? Vergleiche jede Spalte mit den targets.', [grid('Entscheidungen:', ['NOT A', 'NOT B', 'AND', 'OR', 'XOR'], cases), area('Vergleich:', 3)], 'Ein erfolgreiches Training liefert für 00 die Entscheidungen 1, 1, 0, 0, 0; für 01: 1, 0, 0, 1, 1; für 10: 0, 1, 0, 1, 1; für 11: 0, 0, 1, 1, 0. Die outputs und weights können von Lauf zu Lauf variieren; ein Trainingserfolg ist nicht garantiert.'),
        ]),
        task('t-logik-weights', P(
          'Betrachte unter **Weights** die zweite innere Liste: Sie enthält für jedes output-Neuron eine eigene Zeile mit vier weights von hidden 1 bis hidden 4 und zuletzt dem weight vom Bias-Knoten. Die erste Zeile gehört zu NOT A, die fünfte zu XOR. Die Zahlen sind gerundet; du kannst auch in der Visualisierung über die Verbindungen fahren.',
          'Notiere die fünf weights für NOT A und XOR. Wähle dann sample 00 und lies die vier hidden-Werte und den XOR-output in der network visualisation ab.',
        ), [
          question('q-logik-weights', 'Vergleiche die Vorzeichen der Verbindungen zu NOT A und XOR. Was bedeutet ein positives beziehungsweise negatives weight bei gleichem hidden-Wert?', [grid('Weights:', ['zu NOT A', 'zu XOR'], [['h1', 'hidden 1'], ['h2', 'hidden 2'], ['h3', 'hidden 3'], ['h4', 'hidden 4'], ['bias', 'Bias-Knoten']]), area('Vergleich:', 3)], 'Die Werte und Vorzeichen hängen vom Training ab. Ein positiver Beitrag erhöht die gewichtete Summe des betreffenden outputs, ein negativer senkt sie. Die anderen hidden-Werte und das weight vom Bias-Knoten wirken ebenfalls mit.'),
          question('q-logik-nachvollzug', 'Berechne für sample 00 näherungsweise die gewichtete Summe des XOR-outputs aus den vier hidden-Werten und den notierten XOR-weights; addiere das weight vom Bias-Knoten. Lies den output im [Sigmoid-Schaubild](sigmoid:) ab und vergleiche mit der App. Liegt z ausserhalb des Bereichs −6 bis 6, verwende den nächstgelegenen Randwert als Näherung.', [area('Rechnung und Vergleich:', 4)], 'Für dein Netz gilt z = h1 × w1 + h2 × w2 + h3 × w3 + h4 × w4 + 1 × wBK. Die Sigmoidfunktion bildet z auf den XOR-output ab. Für z kleiner als −6 liegt der output noch näher bei 0, für z grösser als 6 noch näher bei 1. Wegen gerundeter weights und hidden-Werte sind kleine Abweichungen zur App möglich.'),
        ]),
      ],
    },
  ],
};
