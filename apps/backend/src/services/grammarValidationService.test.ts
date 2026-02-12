import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { RuleBasedGrammarValidationService } from './grammarValidationService';

const service = new RuleBasedGrammarValidationService();

const expected = {
  subject: 'I',
  auxiliary: ['have', 'been'],
  verb: 'living',
  location: 'here',
  time_expression: 'for 5 years',
  tense: 'present_perfect_continuous' as const
};

describe('RuleBasedGrammarValidationService', () => {
  it('accepts correct structure', () => {
    const result = service.validateSentenceStructure('I have been living here for 5 years.', expected);
    assert.equal(result.isCorrect, true);
  });

  it('flags since with duration and wrong auxiliary', () => {
    const result = service.validateSentenceStructure('I am living here since 5 years', expected);
    assert.equal(result.isCorrect, false);
    assert.ok(result.mistakes.some((m) => m.type === 'auxiliary'));
    assert.ok(result.mistakes.some((m) => m.type === 'preposition'));
  });
});
