import { Link, useLocation, useNavigate, useParams } from 'react-router';
import { Badge, Button, Card, CardHeader } from '../../../ui';
import { demoData, type DemoInterview } from '../../demo/demoData';
import '../../workspace.css';

export function ResultPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const stateResult = (location.state as { interview?: DemoInterview } | null)?.interview;
  const interview = stateResult ?? demoData.getInterviews().find((item) => item.id === id);

  if (!interview) {
    return <section className="page-section"><h1>Результат не найден</h1><p className="workspace-muted">Возможно, запись была удалена.</p><Link to="/interviews/history">Перейти к истории</Link></section>;
  }

  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>Результат собеседования</h1><p>{interview.role} · {interview.level}</p></div><Badge variant="warning">Демо-результат</Badge></div>
      <div className="result-layout">
        <Card className="result-score-card">
          <div className="result-score-ring"><strong>{interview.score.toFixed(1)}</strong><span>/10</span></div>
          <h2>{interview.score >= 8 ? 'Хороший результат' : interview.score >= 6.5 ? 'Есть хорошая база' : 'Есть куда расти'}</h2>
          <p>Условная оценка для проверки интерфейса. Не является оценкой AI.</p>
        </Card>
        <Card>
          <CardHeader title="Разбор ответов" description="Ответы доступны в рамках локальной демо-сессии." />
          <div className="result-answer-list">
            {interview.questions.map((question, index) => (
              <div className="result-answer-item" key={`${interview.id}-${index}`}>
                <strong>{index + 1}. {question}</strong>
                <p>{interview.answers[index] || 'Ответ не указан.'}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="workspace-actions">
        <Link className="workspace-text-link" to="/interviews/history">История собеседований</Link>
        <Button onClick={() => navigate('/interviews')}>Пройти ещё раз</Button>
      </div>
    </section>
  );
}
