import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Button, Card, CardHeader, Select } from '../../../ui';
import '../../workspace.css';

export function SetupPage() {
  const navigate = useNavigate();
  const [role, setRole] = useState('Frontend Developer');
  const [level, setLevel] = useState('Junior');
  const [topic, setTopic] = useState('Все темы');

  function start() {
    navigate('/interviews/session', { state: { role, level, topic } });
  }

  return (
    <section className="page-section">
      <div className="page-heading">
        <div><h1>Собеседования</h1><p>Настрой тренировочное техническое собеседование</p></div>
        <Link className="workspace-text-link" to="/interviews/history">История собеседований →</Link>
      </div>
      <div className="workspace-two-column">
        <Card>
          <CardHeader title="Параметры собеседования" description="Выбери специализацию и сложность вопросов." />
          <div className="workspace-form">
            <Select label="Желаемая должность" value={role} onChange={(event) => setRole(event.target.value)} options={[
              { label: 'Frontend Developer', value: 'Frontend Developer' },
              { label: 'Backend Developer', value: 'Backend Developer' },
              { label: 'Python Developer', value: 'Python Developer' },
              { label: 'Java Developer', value: 'Java Developer' },
              { label: 'Fullstack Developer', value: 'Fullstack Developer' },
            ]} />
            <Select label="Уровень" value={level} onChange={(event) => setLevel(event.target.value)} options={[
              { label: 'Junior', value: 'Junior' }, { label: 'Middle', value: 'Middle' }, { label: 'Senior', value: 'Senior' },
            ]} />
            <Select label="Тема" value={topic} onChange={(event) => setTopic(event.target.value)} options={[
              { label: 'Все темы', value: 'Все темы' }, { label: 'Python', value: 'Python' }, { label: 'Java', value: 'Java' },
              { label: 'SQL', value: 'SQL' }, { label: 'System Design', value: 'System Design' }, { label: 'Frontend', value: 'Frontend' },
            ]} />
            <Button fullWidth onClick={start}>Начать собеседование</Button>
          </div>
        </Card>
        <Card className="workspace-info-card">
          <div className="workspace-illustration" aria-hidden="true">◎</div>
          <h2>Как проходит тренировка</h2>
          <ol className="workspace-steps">
            <li><strong>Вопросы</strong><span>Ответь на подборку технических вопросов.</span></li>
            <li><strong>Практика</strong><span>Запиши ответ в текстовом поле.</span></li>
            <li><strong>Результат</strong><span>Посмотри демонстрационную оценку и историю.</span></li>
          </ol>
          <p className="workspace-demo-note">Сейчас используется локальный сценарий. AI-оценивание и голосовой режим появятся после подключения backend.</p>
        </Card>
      </div>
    </section>
  );
}
