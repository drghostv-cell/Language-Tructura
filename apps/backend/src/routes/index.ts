import express from 'express';
import { db } from '../data/seed';
import { RuleBasedGrammarValidationService } from '../services/grammarValidationService';
import { ValidateOrderRequest, ValidateTextRequest } from '@lt/shared';

const router = express.Router();
const grammar = new RuleBasedGrammarValidationService();

router.get('/health', (_req, res) => {
  res.json({ ok: true });
});

router.get('/sentences', (_req, res) => {
  res.json(db.sentences);
});

router.get('/sentences/:id', (req, res) => {
  const sentence = db.sentences.find((s) => s.id === req.params.id);
  if (!sentence) {
    res.status(404).json({ message: 'Sentence not found' });
    return;
  }
  res.json(sentence);
});

router.get('/patterns', (_req, res) => {
  res.json(db.patterns);
});

router.get('/explanations', (_req, res) => {
  res.json(db.explanationBlocks);
});

router.post('/exercise/validate-order', (req, res) => {
  const body = req.body as ValidateOrderRequest;
  const exercise = db.exercises.find((e) => e.id === body.exerciseId && e.type === 'order');
  if (!exercise) {
    res.status(404).json({ message: 'Exercise not found' });
    return;
  }

  const result = grammar.validateOrder(body, exercise);
  res.json(result);
});

router.post('/exercise/validate-text', (req, res) => {
  const body = req.body as ValidateTextRequest;
  const exercise = db.exercises.find((e) => e.id === body.exerciseId && e.type === 'transformation');
  if (!exercise) {
    res.status(404).json({ message: 'Exercise not found' });
    return;
  }

  const result = grammar.validateText(body, exercise);
  if (!result.isCorrect) {
    db.userMistakes.push({
      id: `m${db.userMistakes.length + 1}`,
      userId: 'demo-user',
      exerciseId: exercise.id,
      mistakeType: result.mistakes[0].type,
      inputText: body.inputText,
      detected: { mistakes: result.mistakes },
      feedbackTr: result.mistakes.map((m) => m.messageTr).join(' '),
      createdAt: new Date().toISOString()
    });
  }

  res.json(result);
});

export default router;
