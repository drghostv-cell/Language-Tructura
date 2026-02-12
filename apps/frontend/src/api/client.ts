import { Exercise, ExplanationBlock, Sentence, ValidateOrderResponse, ValidateTextResponse } from '@lt/shared';

const API_BASE = 'http://localhost:4000';

export const fetchSentence = async (): Promise<Sentence> => {
  const res = await fetch(`${API_BASE}/sentences/s1`);
  return res.json();
};

export const fetchExplanations = async (): Promise<ExplanationBlock[]> => {
  const res = await fetch(`${API_BASE}/explanations`);
  return res.json();
};

export const fetchExercises = async (): Promise<Exercise[]> => {
  const sentenceRes = await fetch(`${API_BASE}/sentences`);
  await sentenceRes.json();
  const order: Exercise = {
    id: 'e1',
    sentenceId: 's1',
    type: 'order',
    payload: { shuffledBlocks: ['I', 'working', 'for 3 years', 'have been', 'here'] },
    expectedStructure: {
      subject: 'I', auxiliary: ['have', 'been'], verb: 'working', location: 'here', time_expression: 'for 3 years', tense: 'present_perfect_continuous'
    }
  };
  const text: Exercise = {
    id: 'e2',
    sentenceId: 's1',
    type: 'transformation',
    payload: { promptTr: 'Ben 5 yıldır burada yaşıyorum.' },
    expectedStructure: {
      subject: 'I', auxiliary: ['have', 'been'], verb: 'living', location: 'here', time_expression: 'for 5 years', tense: 'present_perfect_continuous'
    }
  };
  return [order, text];
};

export const validateOrder = async (exerciseId: string, orderedBlocks: string[]): Promise<ValidateOrderResponse> => {
  const res = await fetch(`${API_BASE}/exercise/validate-order`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exerciseId, orderedBlocks })
  });
  return res.json();
};

export const validateText = async (exerciseId: string, inputText: string): Promise<ValidateTextResponse> => {
  const res = await fetch(`${API_BASE}/exercise/validate-text`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ exerciseId, inputText })
  });
  return res.json();
};
