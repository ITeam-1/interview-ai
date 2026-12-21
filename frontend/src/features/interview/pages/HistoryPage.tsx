import { Link } from 'react-router';
import { Badge, Card, CardHeader } from '../../../ui';
import { demoData } from '../../demo/demoData';
import '../../workspace.css';

const dateFormat = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' });

export function HistoryPage() {
  const interviews = demoData.getInterviews();
  return (
    <section className="page-section">
      <div className="page-heading"><div><h1>История собеседований</h1><p>Все завершённые тренировочные сессии</p></div><Link className="workspace-text-link" to="/interviews">Новое собеседование →</Link></div>
      <Card>
        <CardHeader title="Мои результаты" />
        {interviews.length === 0 ? (
          <div className="workspace-empty"><span>◷</span><h2>Пока нет собеседований</h2><p>Заверши первую тренировку, и её результат появится здесь.</p><Link to="/interviews">Начать собеседование</Link></div>
        ) : (
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Должность</th><th>Дата</th><th>Тема</th><th>Оценка</th><th>Статус</th><th /></tr></thead>
              <tbody>{interviews.map((item) => (
                <tr key={item.id}>
                  <td>{item.role}</td><td>{dateFormat.format(new Date(item.date))}</td><td>{item.topic}</td>
                  <td>{item.score.toFixed(1)}/10</td><td><Badge variant="success">Завершено</Badge></td>
                  <td><Link to={`/interviews/result/${item.id}`}>Открыть</Link></td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </Card>
    </section>
  );
}
