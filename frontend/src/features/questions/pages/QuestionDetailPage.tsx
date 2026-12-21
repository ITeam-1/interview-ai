import { Link, useParams } from 'react-router';
import { Badge, Card, CardHeader } from '../../../ui';
import { DEMO_QUESTIONS } from '../../demo/demoData';
import '../../workspace.css';

export function QuestionDetailPage() {
  const { id } = useParams();
  const question = DEMO_QUESTIONS.find((item) => item.id === id);
  if (!question) return <section className="page-section"><h1>Вопрос не найден</h1><Link to="/questions">Вернуться к базе вопросов</Link></section>;

  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>{question.title}</h1><p>Теория и пример ответа</p></div><Link className="workspace-text-link" to="/questions">← К базе вопросов</Link></div>
      <Card>
        <div className="question-meta"><Badge>{question.topic}</Badge><Badge variant="warning">{question.level}</Badge></div>
        <CardHeader title="Вопрос" />
        <p className="question-detail-description">{question.description}</p>
        <div className="question-detail-answer"><h3>Пример ответа</h3><p>{question.answer}</p></div>
      </Card>
      <div className="workspace-banner"><div><h2>Проверь знания на практике</h2><p>Попробуй ответить на похожие вопросы в тренировочном интервью.</p></div><Link to="/interviews">Начать собеседование</Link></div>
    </section>
  );
}
