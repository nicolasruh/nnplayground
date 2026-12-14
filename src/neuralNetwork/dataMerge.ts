export type SerializedSample = [number[], number[], [boolean]];

export type DataSet = {
  samples: SerializedSample[];
  targetLabels?: string[];
};

export type NamedDataSet = { name: string; data: DataSet };

export type MergeReport = {
  data: DataSet;
  added: number;
  duplicates: number;
  duplicatesIncluded: number;
  conflicts: number;
  splitConflicts: number;
  messages: string[];
};

const vectorKey = (values: number[]) => JSON.stringify(values);

export const mergeDataSets = (
  base: DataSet,
  imports: NamedDataSet[],
  includeConflicts = false,
  includeDuplicates = false
): MergeReport => {
  const samples = base.samples.slice();
  let labels = base.targetLabels?.slice();
  let inputSize = samples[0]?.[0].length;
  let outputSize = samples[0]?.[1].length ?? labels?.length;
  const byInput = new Map<string, SerializedSample[]>();
  const messages: string[] = [];
  let added = 0;
  let duplicates = 0;
  let duplicatesIncluded = 0;
  let conflicts = 0;
  let splitConflicts = 0;

  const remember = (sample: SerializedSample) => {
    const key = vectorKey(sample[0]);
    const previous = byInput.get(key) || [];
    previous.push(sample);
    byInput.set(key, previous);
  };
  samples.forEach((sample, index) => {
    const previous = byInput.get(vectorKey(sample[0])) || [];
    if (previous.some((item) => item[2][0] !== sample[2][0])) {
      messages.push(`Current data, sample ${index + 1}: the same input occurs in both train and test data; existing data is unchanged.`);
    }
    if (previous.some((item) => vectorKey(item[1]) !== vectorKey(sample[1]))) {
      messages.push(`Current data, sample ${index + 1}: the same input has different targets; existing data is unchanged.`);
    } else if (previous.length) {
      messages.push(`Current data, sample ${index + 1}: duplicate already exists; existing data is unchanged.`);
    }
    remember(sample);
  });

  for (const { name, data } of imports) {
    const sample = data.samples[0];
    if (sample && inputSize !== undefined && sample[0].length !== inputSize) {
      messages.push(`${name}: input size ${sample[0].length} does not match ${inputSize}; file skipped.`);
      continue;
    }
    if (sample && outputSize !== undefined && sample[1].length !== outputSize) {
      messages.push(`${name}: target size ${sample[1].length} does not match ${outputSize}; file skipped.`);
      continue;
    }
    if (data.targetLabels && outputSize !== undefined && data.targetLabels.length !== outputSize) {
      messages.push(`${name}: target label count does not match ${outputSize}; file skipped.`);
      continue;
    }
    if (labels && data.targetLabels && vectorKeyLabels(labels) !== vectorKeyLabels(data.targetLabels)) {
      messages.push(`${name}: target labels or their order differ; file skipped.`);
      continue;
    }
    if (samples.length > 0 && (!labels || !data.targetLabels)) {
      messages.push(`${name}: target labels are missing; verify that inputs and targets have the same meaning.`);
    }
    if (!labels && data.targetLabels) labels = data.targetLabels.slice();
    if (sample) {
      inputSize ??= sample[0].length;
      outputSize ??= sample[1].length;
    }

    data.samples.forEach((incoming, index) => {
      const previous = byInput.get(vectorKey(incoming[0])) || [];
      const sameTarget = previous.some((item) => vectorKey(item[1]) === vectorKey(incoming[1]));
      const differentSplit = previous.some((item) => item[2][0] !== incoming[2][0]);
      if (sameTarget) {
        duplicates++;
        if (differentSplit) {
          splitConflicts++;
          messages.push(`${name}, sample ${index + 1}: duplicate has a different train/test assignment; existing assignment kept.`);
          return;
        }
        if (includeDuplicates) {
          samples.push(incoming);
          remember(incoming);
          added++;
          duplicatesIncluded++;
        }
        return;
      }
      if (previous.length) {
        conflicts++;
        const existing = previous.map((item) => `${vectorKey(item[1])} (${item[2][0] ? 'train' : 'test'})`).join(', ');
        messages.push(`${name}, sample ${index + 1}: target ${vectorKey(incoming[1])} (${incoming[2][0] ? 'train' : 'test'}) conflicts with ${existing}${differentSplit ? '; different train/test assignment, skipped' : includeConflicts ? '; included' : '; skipped'}.`);
        if (differentSplit) splitConflicts++;
        if (!includeConflicts || differentSplit) return;
      }
      samples.push(incoming);
      remember(incoming);
      added++;
    });
  }

  return { data: { samples, targetLabels: labels }, added, duplicates, duplicatesIncluded, conflicts, splitConflicts, messages };
};

const vectorKeyLabels = (values: string[]) => JSON.stringify(values);
