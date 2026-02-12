import { Sentence } from '@lt/shared';

interface Props {
  sentence: Sentence;
  onSelect: (key: string) => void;
}

export function SentenceBreakdown({ sentence, onSelect }: Props) {
  const blocks = [
    { key: 'subject', value: sentence.structure.subject },
    { key: 'aux_have_been', value: sentence.structure.auxiliary.join(' ') },
    { key: 'verb', value: sentence.structure.verb },
    { key: 'location', value: sentence.structure.location },
    { key: 'for_vs_since', value: sentence.structure.time_expression }
  ];

  return (
    <section className="card">
      <h2>Structural Breakdown</h2>
      <div className="chip-grid">
        {blocks.map((b) => (
          <button key={b.key} className="chip clickable" onClick={() => onSelect(b.key)}>
            {b.value}
          </button>
        ))}
      </div>
      <small>Bloklara tıklayarak Türkçe açıklamayı görüntüleyin.</small>
    </section>
  );
}
