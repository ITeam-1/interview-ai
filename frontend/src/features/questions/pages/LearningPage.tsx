import { useState } from 'react';
import { Link } from 'react-router';
import { Button, Card, CardHeader } from '../../../ui';
import { DEMO_QUESTIONS } from '../../demo/demoData';
import '../../workspace.css';

export function LearningPage() {
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const question = DEMO_QUESTIONS[index];
  function next() { setIndex((value) => (value + 1) % DEMO_QUESTIONS.length); setRevealed(false); }

  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>Режим обучения</h1><p>Изучай вопросы последовательно и проверяй себя</p></div><Link className="workspace-text-link" to="/questions">← К базе вопросов</Link></div>
      <Card>
        <div className="learning-topline"><span>Вопрос {index + 1} из {DEMO_QUESTIONS.length}</span><span>{question.topic} · {question.level}</span></div>
        <div className="workspace-progress-track"><span style={{ width: `${((index + 1) / DEMO_QUESTIONS.length) * 100}%` }} /></div>
        <CardHeader title={question.title} description={question.description} />
        {revealed ? <div className="question-detail-answer"><h3>Ответ</h3><p>{question.answer}</p></div> : <div className="learning-hidden-answer">Сначала попробуй самостоятельно сформулировать ответ, затем открой пример.</div>}
        <div className="workspace-actions"><Button variant="secondary" onClick={() => setRevealed((value) => !value)}>{revealed ? 'Скрыть ответ' : 'Показать ответ'}</Button><Button onClick={next}>Следующий вопрос →</Button></div>
      </Card>
    </section>
  );
}
