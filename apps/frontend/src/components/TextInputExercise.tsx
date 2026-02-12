import { useState } from 'react';
import { Exercise, ValidateTextResponse } from '@lt/shared';

interface Props {
  exercise: Exercise;
  onValidate: (inputText: string) => Promise<ValidateTextResponse>;
}

export function TextInputExercise({ exercise, onValidate }: Props) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<ValidateTextResponse>();

  return (
    <section className="card">
      <h2>Turkish → English Transformation</h2>
      <p><strong>TR:</strong> {(exercise.payload.promptTr as string) || ''}</p>
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={3}
        placeholder="English sentence..."
      />
      <button onClick={async () => setResult(await onValidate(input))}>Validate Text</button>
      {result && (
        <div>
          <p className={result.isCorrect ? 'success' : 'errorText'}>
            {result.isCorrect ? 'Tebrikler! Yapı doğru.' : 'Geliştirme gerekli.'}
          </p>
          {!result.isCorrect && (
            <ul>
              {result.mistakes.map((m, i) => <li key={i}>{m.messageTr}</li>)}
            </ul>
          )}
          <p><strong>Doğru cümle:</strong> {result.correction}</p>
        </div>
      )}
    </section>
  );
}
