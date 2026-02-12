# Language Tructura MVP Architecture

## Frontend Architecture
- React + Vite + TypeScript application under `apps/frontend`.
- Page composition in `App.tsx`.
- Components:
  - `SentenceViewer`
  - `SentenceBreakdown`
  - `GrammarExplanationPanel`
  - `DragDropConstructor`
  - `TextInputExercise`
  - `FeedbackPanel`

## Component Hierarchy
- `App`
  - `SentenceViewer`
  - `SentenceBreakdown`
  - `GrammarExplanationPanel`
  - `DragDropConstructor`
  - `TextInputExercise`
  - `FeedbackPanel`

## Backend Architecture
- Node.js + Express + TypeScript under `apps/backend`.
- Routes expose required endpoints:
  - `GET /sentences`
  - `GET /sentences/:id`
  - `POST /exercise/validate-order`
  - `POST /exercise/validate-text`
  - `GET /patterns`
  - `GET /explanations`
- Services:
  - `GrammarValidationService` interface
  - `RuleBasedGrammarValidationService` implementation

## Database Schema (logical)
- `Sentence`: `id`, `englishText`, `turkishEquivalent`, `tense`, `structure`
- `Pattern`: `id`, `code`, `name`, `formula`
- `Exercise`: `id`, `sentenceId`, `type`, `payload`, `expectedStructure`
- `ExplanationBlock`: `id`, `key`, `titleTr`, `bodyTr`, `rule`
- `UserProgress`: `id`, `userId`, `exerciseId`, `status`, `score`, `attemptCount`, timestamps
- `UserMistake`: `id`, `userId`, `exerciseId`, `mistakeType`, `inputText`, `detected`, `feedbackTr`, `createdAt`

## Example Data
- Sentence: `I have been working here for 3 years.`
- Turkish equivalent: `Ben 3 yıldır burada çalışıyorum.`
- Structure fields:
  - `subject`: `I`
  - `auxiliary`: `[have, been]`
  - `verb`: `working`
  - `location`: `here`
  - `time_expression`: `for 3 years`
  - `tense`: `present_perfect_continuous`

## Validation Logic Pseudocode
```text
validateSentenceStructure(input, expected):
  normalized = normalize(input)
  mistakes = []

  if not contains("have/has been"):
    mistakes += auxiliary_error

  if main_verb_not_ing(normalized):
    mistakes += tense_error

  if contains("since") and duration_expression(normalized):
    mistakes += preposition_error

  if expected requires "for" and input lacks "for":
    mistakes += preposition_error

  if component order does not match expected:
    mistakes += word_order_error

  return {
    isCorrect: mistakes is empty,
    mistakes,
    correction: canonical_sentence(expected)
  }
```
