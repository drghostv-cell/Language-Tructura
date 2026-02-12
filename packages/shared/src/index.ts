export type TenseType = 'present_perfect_continuous';

export type ComponentType =
  | 'subject'
  | 'auxiliary'
  | 'verb'
  | 'location'
  | 'time_expression';

export type MistakeType = 'word_order' | 'auxiliary' | 'tense' | 'preposition';

export interface SentenceStructure {
  subject: string;
  auxiliary: string[];
  verb: string;
  location: string;
  time_expression: string;
  tense: TenseType;
}

export interface Sentence {
  id: string;
  englishText: string;
  turkishEquivalent: string;
  tense: TenseType;
  structure: SentenceStructure;
}

export interface Pattern {
  id: string;
  code: TenseType;
  name: string;
  formula: string;
}

export interface ExplanationBlock {
  id: string;
  key: 'aux_have_been' | 'ing_usage' | 'for_vs_since';
  titleTr: string;
  bodyTr: string;
  rule: {
    when: string;
    check: string;
  };
}

export interface Exercise {
  id: string;
  sentenceId: string;
  type: 'order' | 'transformation';
  payload: Record<string, unknown>;
  expectedStructure: SentenceStructure;
}

export interface ValidateOrderRequest {
  exerciseId: string;
  orderedBlocks: string[];
}

export interface ValidateOrderResponse {
  isCorrect: boolean;
  incorrectPositions: number[];
  feedbackTr: string;
  correctionOrder: string[];
}

export interface ValidateTextRequest {
  exerciseId: string;
  inputText: string;
}

export interface DetectedMistake {
  type: MistakeType;
  messageTr: string;
}

export interface ValidateTextResponse {
  isCorrect: boolean;
  mistakes: DetectedMistake[];
  correction: string;
}
