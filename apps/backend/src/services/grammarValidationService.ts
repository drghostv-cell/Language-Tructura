import {
  ValidateTextResponse,
  ValidateOrderResponse,
  ValidateOrderRequest,
  ValidateTextRequest,
  Exercise,
  SentenceStructure
} from '@lt/shared';

export interface GrammarValidationService {
  validateSentenceStructure(input: string, expected: SentenceStructure): ValidateTextResponse;
  explainMistake(input: string, expected: SentenceStructure): string[];
  suggestCorrection(expected: SentenceStructure): string;
  validateOrder(request: ValidateOrderRequest, exercise: Exercise): ValidateOrderResponse;
}

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[.,!?]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

const isDurationExpression = (text: string) => /\b\d+\s+(year|years|month|months|week|weeks|day|days)\b/.test(text);

export class RuleBasedGrammarValidationService implements GrammarValidationService {
  validateSentenceStructure(input: string, expected: SentenceStructure): ValidateTextResponse {
    const normalized = normalize(input);
    const tokens = normalized.split(' ');
    const mistakes = [] as ValidateTextResponse['mistakes'];

    const hasHaveBeen = /\b(have|has) been\b/.test(normalized);
    if (!hasHaveBeen) {
      mistakes.push({
        type: 'auxiliary',
        messageTr: "Yardımcı fiil hatası: Present Perfect Continuous için 'have/has been' kullanılmalıdır."
      });
    }

    const hasIng = tokens.some((t) => t.endsWith('ing'));
    if (!hasIng) {
      mistakes.push({
        type: 'tense',
        messageTr: "Fiil formu hatası: Bu yapıda ana fiil '-ing' almalıdır."
      });
    }

    const hasSince = /\bsince\b/.test(normalized);
    const hasFor = /\bfor\b/.test(normalized);
    if (hasSince && isDurationExpression(normalized)) {
      mistakes.push({
        type: 'preposition',
        messageTr:
          "Bu cümle yanlış çünkü 'since' belirli bir başlangıç zamanı gerektirir. Süre belirtirken 'for' kullanılmalıdır."
      });
    }

    if (!hasFor && expected.time_expression.startsWith('for')) {
      mistakes.push({
        type: 'preposition',
        messageTr: "Süre ifadesinde doğru edat 'for' olmalıdır."
      });
    }

    const expectedOrder = [
      expected.subject.toLowerCase(),
      expected.auxiliary.join(' '),
      expected.verb.toLowerCase(),
      expected.location.toLowerCase()
    ];

    const orderSignal = expectedOrder.every((part, idx) => {
      if (idx === expectedOrder.length - 1) {
        return normalized.indexOf(part) > normalized.indexOf(expectedOrder[idx - 1]);
      }
      return normalized.indexOf(part) <= normalized.indexOf(expectedOrder[idx + 1]);
    });

    if (!orderSignal) {
      mistakes.push({
        type: 'word_order',
        messageTr: 'Kelime sırası hatası: Özne + have been + fiil-ing + yer + zaman sırasını takip edin.'
      });
    }

    return {
      isCorrect: mistakes.length === 0,
      mistakes,
      correction: this.suggestCorrection(expected)
    };
  }

  explainMistake(input: string, expected: SentenceStructure): string[] {
    return this.validateSentenceStructure(input, expected).mistakes.map((m) => m.messageTr);
  }

  suggestCorrection(expected: SentenceStructure): string {
    return `${expected.subject} ${expected.auxiliary.join(' ')} ${expected.verb} ${expected.location} ${expected.time_expression}.`;
  }

  validateOrder(request: ValidateOrderRequest, exercise: Exercise): ValidateOrderResponse {
    const expected = [
      exercise.expectedStructure.subject,
      exercise.expectedStructure.auxiliary.join(' '),
      exercise.expectedStructure.verb,
      exercise.expectedStructure.location,
      exercise.expectedStructure.time_expression
    ];

    const incorrectPositions = request.orderedBlocks
      .map((block, index) => (block === expected[index] ? -1 : index))
      .filter((index) => index >= 0);

    return {
      isCorrect: incorrectPositions.length === 0,
      incorrectPositions,
      feedbackTr:
        incorrectPositions.length === 0
          ? 'Harika! Cümleyi doğru kurdun.'
          : 'Bazı bloklar yanlış sırada. Özellikle yardımcı fiil ve zaman ifadesi konumuna dikkat et.',
      correctionOrder: expected
    };
  }

  validateText(request: ValidateTextRequest, exercise: Exercise): ValidateTextResponse {
    return this.validateSentenceStructure(request.inputText, exercise.expectedStructure);
  }
}
