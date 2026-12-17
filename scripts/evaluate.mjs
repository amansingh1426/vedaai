import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export function evaluate(rows) {
  if (!Array.isArray(rows) || !rows.length) throw Error('Expected labeled mappings');
  const seen = new Set();
  let correct = 0;
  for (const row of rows) {
    if (!row.questionId || seen.has(row.questionId) ||
        ![row.expected, row.predicted].every(id => id === null || typeof id === 'string')) {
      throw Error('Expected unique questions with gold and predicted answer IDs');
    }
    seen.add(row.questionId);
    if (row.expected === row.predicted) correct++;
  }
  return { correct, total: rows.length, accuracy: correct / rows.length };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(evaluate(JSON.parse(readFileSync(process.argv[2], 'utf8'))));
}
