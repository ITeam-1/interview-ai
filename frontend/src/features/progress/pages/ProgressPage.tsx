    import { Link } from 'react-router';
import { Card, CardHeader } from '../../../ui';
import { demoData } from '../../demo/demoData';
import '../../workspace.css';

export function ProgressPage() {
  const interviews = demoData.getInterviews();
  const average = interviews.length ? interviews.reduce((sum, item) => sum + item.score, 0) / interviews.length : 0;
  const percent = Math.min(100, Math.round(average * 10));
  const scores = interviews.slice(0, 6).reverse();
  const strong = scores.length ? ['Практика регулярных ответов', 'Структурирование мыслей'] : ['После первых тренировок здесь появятся сильные стороны'];
  const growth = scores.length ? ['Углубить знания по выбранной специализации', 'Отработать сложные технические вопросы'] : ['Пройти первое собеседование', 'Добавить навыки в профиль'];

  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>Прогресс</h1><p>Аналитика подготовки и персональная динамика</p></div></div>
      <div className="progress-overview-grid">
        <Card className="progress-circle-card"><div className="progress-circle" style={{ background: `conic-gradient(var(--ui-accent) ${percent}%, var(--ui-border) ${percent}% 100%)` }}><div><strong>{percent}%</strong><span>Общий прогресс</span></div></div></Card>
        <Card><span className="stat-label">Собеседований</span><strong className="stat-value">{interviews.length}</strong></Card>
        <Card><span className="stat-label">Средний балл</span><strong className="stat-value">{interviews.length ? average.toFixed(1) : '—'}</strong></Card>
        <Card><span className="stat-label">Время практики</span><strong className="stat-value">{(interviews.length * 0.3).toFixed(1)} ч</strong></Card>
      </div>
      <Card>
        <CardHeader title="Динамика прогресса" description="Оценки завершённых демо-собеседований." />
        {scores.length ? (
          <div className="progress-chart" role="img" aria-label="График оценок собеседований">
            <div className="progress-chart-bars">{scores.map((item, index) => <div className="progress-chart-column" key={item.id}><div className="progress-chart-bar" style={{ height: `${item.score * 10}%` }} /><span>{index + 1}</span></div>)}</div>
            <div className="progress-chart-scale"><span>10</span><span>5</span><span>0</span></div>
          </div>
        ) : <div className="workspace-empty"><h2>Пока недостаточно данных</h2><p>Пройди собеседование, чтобы увидеть динамику.</p><Link to="/interviews">Начать практику</Link></div>}
      </Card>
      <div className="progress-bottom-grid">
        <Card><CardHeader title="Сильные стороны" /><ul className="progress-list">{strong.map((item) => <li key={item}>{item}</li>)}</ul></Card>
        <Card><CardHeader title="Зоны роста" /><ul className="progress-list">{growth.map((item) => <li key={item}>{item}</li>)}</ul></Card>
      </div>
      <p className="workspace-demo-note">Аналитика демонстрационная и строится только на локальных тренировках. Реальные рекомендации появятся после интеграции backend и AI.</p>
    </section>
  );
}
