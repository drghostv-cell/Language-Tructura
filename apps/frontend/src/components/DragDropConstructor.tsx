import { useMemo, useState } from 'react';
import { Exercise, ValidateOrderResponse } from '@lt/shared';

interface Props {
  exercise: Exercise;
  onValidate: (orderedBlocks: string[]) => Promise<ValidateOrderResponse>;
}

export function DragDropConstructor({ exercise, onValidate }: Props) {
  const initial = useMemo(() => (exercise.payload.shuffledBlocks as string[]) ?? [], [exercise.payload]);
  const [order, setOrder] = useState<string[]>(initial);
  const [result, setResult] = useState<ValidateOrderResponse>();

  const move = (index: number, direction: -1 | 1) => {
    const next = [...order];
    const target = index + direction;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    setOrder(next);
  };

  return (
    <section className="card">
      <h2>Interactive Construction</h2>
      <p>Blokları doğru sıraya getir (oklarla):</p>
      <div className="stack">
        {order.map((block, idx) => (
          <div key={block + idx} className={`row ${result?.incorrectPositions.includes(idx) ? 'error' : ''}`}>
            <span>{idx + 1}. {block}</span>
            <div>
              <button onClick={() => move(idx, -1)}>↑</button>
              <button onClick={() => move(idx, 1)}>↓</button>
            </div>
          </div>
        ))}
      </div>
      <button onClick={async () => setResult(await onValidate(order))}>Validate Order</button>
      {result && <p className={result.isCorrect ? 'success' : 'errorText'}>{result.feedbackTr}</p>}
    </section>
  );
}
