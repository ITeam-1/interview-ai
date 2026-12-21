import { useMemo, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { useLocation, useNavigate } from 'react-router';
import { Button, Card, CardHeader } from '../../../ui';
import { DEMO_QUESTIONS, demoData, type DemoInterview } from '../../demo/demoData';
import '../../workspace.css';

interface SetupState { role?: string; level?: string; topic?: string }

export function SessionPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const location = useLocation();
  const setup = (location.state ?? {}) as SetupState;
  const role = setup.role ?? 'Frontend Developer';
  const level = setup.level ?? 'Junior';
  const topic = setup.topic ?? 'Все темы';
  const questions = useMemo(() => {
    const filtered = topic === 'Все темы' ? DEMO_QUESTIONS : DEMO_QUESTIONS.filter((item) => item.topic === topic);
    return (filtered.length ? filtered : DEMO_QUESTIONS).slice(0, 5);
  }, [topic]);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const current = questions[index];

  function finish(finalAnswers: string[]) {
    const averageLength = finalAnswers.reduce((sum, item) => sum + item.trim().length, 0) / Math.max(1, finalAnswers.length);
    const score = Math.min(9.5, Math.max(5, Number((6 + averageLength / 100).toFixed(1))));
    const result: DemoInterview = {
      id: `interview-${Date.now()}`,
      role,
      level,
      topic,
      date: new Date().toISOString(),
      score,
      status: 'completed',
      answers: finalAnswers,
      questions: questions.map((item) => item.title),
    };
    demoData.saveInterview(result);
    void queryClient.invalidateQueries({ queryKey: ['dashboard', 'summary'] });
    navigate(`/interviews/result/${result.id}`, { state: { interview: result } });
  }

  function next() {
    if (!answer.trim()) return;
    const updated = [...answers, answer.trim()];
    if (index === questions.length - 1) {
      finish(updated);
      return;
    }
    setAnswers(updated);
    setAnswer('');
    setShowHint(false);
    setIndex((value) => value + 1);
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div><h1>Тренировочное собеседование</h1><p>{role} · {level} · Вопрос {index + 1} из {questions.length}</p></div>
        <Button variant="ghost" onClick={() => navigate('/interviews')}>Завершить</Button>
      </div>
      <div className="interview-session-grid">
        <div className="interview-session-main">
          <Card className="question-prompt">
            <span className="workspace-eyebrow">AI-АГЕНТ · ДЕМО-РЕЖИМ</span>
            <p>Привет! Давай разберём следующий вопрос.</p>
            <h2>{current.title}</h2>
            <span className="workspace-muted">{current.topic} · {current.level}</span>
          </Card>
          <Card>
            <CardHeader title="Твой ответ" description="Напиши ответ так, как отвечал(а) бы интервьюеру." />
            <textarea className="workspace-answer" value={answer} onChange={(event) => setAnswer(event.target.value)} placeholder="Введите ваш ответ..." rows={9} />
            <div className="workspace-answer-footer">
              <span className="workspace-muted">{answer.trim().length} символов</span>
              <Button onClick={next} disabled={!answer.trim()}>{index === questions.length - 1 ? 'Завершить интервью' : 'Следующий вопрос →'}</Button>
            </div>
          </Card>
        </div>
        <aside className="interview-session-aside">
          <Card>
            <CardHeader title="Прогресс" />
            <div className="workspace-progress-track"><span style={{ width: `${((index + 1) / questions.length) * 100}%` }} /></div>
            <strong>{index + 1} / {questions.length}</strong>
            <p className="workspace-muted">Ответы сохраняются локально после завершения.</p>
          </Card>
          <Card>
            <CardHeader title="Подсказка" />
            <Button variant="secondary" fullWidth onClick={() => setShowHint((value) => !value)}>{showHint ? 'Скрыть подсказку' : 'Показать подсказку'}</Button>
            {showHint && <p className="workspace-hint">{current.answer}</p>}
          </Card>
          <p className="workspace-demo-note">Оценка на следующем экране рассчитывается условно по длине ответа. Это не результат AI-анализа.</p>
        </aside>
      </div>
    </section>
  );
}
