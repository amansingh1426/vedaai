import test from 'node:test';
import assert from 'node:assert/strict';
import { validBlocks } from '../lib/blocks.ts';
import { evaluate } from '../scripts/evaluate.mjs';

const questions = [{ number: '1', text: 'Example' }];
test('allows unanswered questions', () => assert.ok(validBlocks(questions, [])));
test('rejects collisions with generated IDs', () => {
  assert.equal(validBlocks(questions, [{text:'A'}, {id:'ans_1', text:'B'}]), false);
  assert.equal(validBlocks(questions, {}), false);
});
test('scores missing answers explicitly', () => {
  assert.equal(evaluate([{questionId:'q1', expected:null, predicted:null},
    {questionId:'q2', expected:'a', predicted:null}]).accuracy, 0.5);
  assert.throws(() => evaluate([]));
});
