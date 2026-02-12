import { Exercise, ExplanationBlock, Sentence, ValidateOrderResponse, ValidateTextResponse } from '@lt/shared';

export interface AppData {
  sentence: Sentence;
  explanations: ExplanationBlock[];
  orderExercise: Exercise;
  textExercise: Exercise;
}

export interface ValidationState {
  orderResult?: ValidateOrderResponse;
  textResult?: ValidateTextResponse;
}
