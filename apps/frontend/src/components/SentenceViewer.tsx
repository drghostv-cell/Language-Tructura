import { Sentence } from '@lt/shared';

interface Props {
  sentence: Sentence;
}

const partLabels: Array<{ key: keyof Sentence['structure']; label: string }> = [
  { key: 'subject', label: 'Subject' },
  { key: 'auxiliary', label: 'Auxiliary' },
  { key: 'verb', label: 'Main verb' },
  { key: 'location', label: 'Location' },
  { key: 'time_expression', label: 'Time expression' }
];

export function SentenceViewer({ sentence }: Props) {
  return (
    <section className="card">
      <h2>Sentence Display</h2>
      <p><strong>English:</strong> {sentence.englishText}</p>
      <p><strong>Türkçe:</strong> {sentence.turkishEquivalent}</p>
      <div className="chip-grid">
        {partLabels.map((part) => {
          const raw = sentence.structure[part.key];
          const value = Array.isArray(raw) ? raw.join(' ') : raw;
          return (
            <div key={part.key} className="chip">
              <span>{part.label}</span>
              <strong>{value}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}
