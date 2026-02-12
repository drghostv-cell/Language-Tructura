interface Props {
  sampleMistake: string;
  sampleFeedback: string;
  sampleCorrection: string;
}

export function FeedbackPanel({ sampleMistake, sampleFeedback, sampleCorrection }: Props) {
  return (
    <section className="card">
      <h2>Feedback Engine Preview</h2>
      <p><strong>Hatalı giriş:</strong> {sampleMistake}</p>
      <p><strong>Açıklama:</strong> {sampleFeedback}</p>
      <p><strong>Doğrusu:</strong> {sampleCorrection}</p>
    </section>
  );
}
