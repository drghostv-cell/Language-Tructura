import { useEffect, useState } from 'react';
import { Exercise, ExplanationBlock, Sentence } from '@lt/shared';
import { fetchExplanations, fetchExercises, fetchSentence, validateOrder, validateText } from './api/client';
import { SentenceViewer } from './components/SentenceViewer';
import { SentenceBreakdown } from './components/SentenceBreakdown';
import { GrammarExplanationPanel } from './components/GrammarExplanationPanel';
import { DragDropConstructor } from './components/DragDropConstructor';
import { TextInputExercise } from './components/TextInputExercise';
import { FeedbackPanel } from './components/FeedbackPanel';
import './styles.css';

export default function App() {
  const [sentence, setSentence] = useState<Sentence>();
  const [explanations, setExplanations] = useState<ExplanationBlock[]>([]);
  const [orderExercise, setOrderExercise] = useState<Exercise>();
  const [textExercise, setTextExercise] = useState<Exercise>();
  const [selectedKey, setSelectedKey] = useState<string>('aux_have_been');

  useEffect(() => {
    const load = async () => {
      const [s, x, e] = await Promise.all([fetchSentence(), fetchExplanations(), fetchExercises()]);
      setSentence(s);
      setExplanations(x);
      setOrderExercise(e.find((item) => item.type === 'order'));
      setTextExercise(e.find((item) => item.type === 'transformation'));
    };
    void load();
  }, []);

  if (!sentence || !orderExercise || !textExercise) {
    return <div className="container"><p>Loading...</p></div>;
  }

  return (
    <main className="container">
      <h1>Interactive Sentence Structure Learning System</h1>
      <div className="grid two">
        <SentenceViewer sentence={sentence} />
        <SentenceBreakdown sentence={sentence} onSelect={setSelectedKey} />
      </div>
      <GrammarExplanationPanel explanations={explanations} selectedKey={selectedKey} />
      <div className="grid two">
        <DragDropConstructor
          exercise={orderExercise}
          onValidate={(orderedBlocks) => validateOrder(orderExercise.id, orderedBlocks)}
        />
        <TextInputExercise
          exercise={textExercise}
          onValidate={(inputText) => validateText(textExercise.id, inputText)}
        />
      </div>
      <FeedbackPanel
        sampleMistake="I am living here since 5 years"
        sampleFeedback="Bu cümle yanlış çünkü 'since' belirli bir başlangıç zamanı gerektirir. Süre belirtirken 'for' kullanılmalıdır."
        sampleCorrection="I have been living here for 5 years."
      />
    </main>
  );
}
