import { ExplanationBlock } from '@lt/shared';

interface Props {
  explanations: ExplanationBlock[];
  selectedKey?: string;
}

export function GrammarExplanationPanel({ explanations, selectedKey }: Props) {
  const selected = explanations.find((e) => e.key === selectedKey) ?? explanations[0];

  return (
    <section className="card">
      <h2>Grammar Explanation</h2>
      <h3>{selected?.titleTr}</h3>
      <p>{selected?.bodyTr}</p>
      <div className="rule">
        <strong>Ne zaman:</strong> {selected?.rule.when}<br />
        <strong>Kural:</strong> {selected?.rule.check}
      </div>
    </section>
  );
}
