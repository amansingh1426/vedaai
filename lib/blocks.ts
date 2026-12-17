export function validBlocks(questions: unknown, answers: unknown): boolean {
  if (!Array.isArray(questions) || !questions.length || !Array.isArray(answers)) return false;
  if (!questions.every(q => typeof q?.text === 'string' && String(q.number ?? '').trim())) return false;
  const seen = new Set<string>();
  return answers.every((answer, index) => {
    if (typeof answer?.text !== 'string') return false;
    const id = answer.id || `ans_${index + 1}`;
    if (typeof id !== 'string' || !id.trim() || seen.has(id)) return false;
    seen.add(id);
    return true;
  });
}
