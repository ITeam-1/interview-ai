import { Link, useNavigate } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { useAuth } from '../../../core/auth/useAuth';
import { Badge, Button, Card, CardHeader, ErrorState, Skeleton, type BadgeVariant } from '../../../ui';
import { dashboardApi, type DashboardSummary, type RecentInterview } from '../api/dashboard.api';
import '../dashboard.css';

const dateFormatter = new Intl.DateTimeFormat('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });

const STATUS_BADGE: Record<RecentInterview['status'], { label: string; variant: BadgeVariant }> = {
  completed: { label: 'Пройдено', variant: 'success' },
  in_progress: { label: 'В процессе', variant: 'warning' },
};

function formatDate(iso: string): string {
  const date = new Date(iso);
  return Number.isNaN(date.getTime()) ? '—' : dateFormatter.format(date);
}

function formatScore(score: number | null): string {
  return score === null ? '—' : `${score.toFixed(1)}/10`;
}

function formatHours(minutes: number): string {
  return `${(minutes / 60).toFixed(1)} ч`;
}

function DashboardContent({ summary }: { summary: DashboardSummary }) {
  const { stats, recentInterviews, recommendations } = summary;

  return (
    <>
      <div className="stats-grid">
        <Card><span className="stat-label">Всего собеседований</span><strong className="stat-value">{stats.totalInterviews}</strong></Card>
        <Card><span className="stat-label">Средний балл</span><strong className="stat-value">{formatScore(stats.averageScore)}</strong></Card>
        <Card><span className="stat-label">Время практики</span><strong className="stat-value">{formatHours(stats.practiceMinutes)}</strong></Card>
        <Card><span className="stat-label">Общий прогресс</span><strong className="stat-value stat-value--accent">{stats.progressPercent}%</strong></Card>
      </div>

      <div className="dashboard-bottom">
        <Card>
          <CardHeader title="Последние собеседования" />
          {recentInterviews.length === 0 ? (
            <p className="muted-text">Вы ещё не проходили собеседований.</p>
          ) : (
            <div className="table-wrap">
              <table className="data-table">
                <thead><tr><th>Вакансия</th><th>Дата</th><th>Оценка AI</th><th>Статус</th></tr></thead>
                <tbody>
                  {recentInterviews.map((item) => (
                    <tr key={item.id}>
                      <td>{item.role}</td>
                      <td>{formatDate(item.date)}</td>
                      <td>{formatScore(item.score)}</td>
                      <td><Badge variant={STATUS_BADGE[item.status].variant} size="sm">{STATUS_BADGE[item.status].label}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>

        <Card>
          <CardHeader title="Рекомендации AI" />
          {recommendations.length === 0 ? (
            <p className="muted-text">Рекомендации появятся после первых собеседований.</p>
          ) : (
            <ul className="recommendation-list">
              {recommendations.map((item) => <li key={item}>✓ {item}</li>)}
            </ul>
          )}
          <Link className="inline-link" to="/progress">Посмотреть прогресс →</Link>
        </Card>
      </div>
    </>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const summaryQuery = useQuery({
    queryKey: ['dashboard', 'summary', user?.id],
    queryFn: dashboardApi.getSummary,
  });

  return (
    <section className="page-section">
      <div className="page-heading">
        <div>
          <h1>Добро пожаловать{user?.name ? `, ${user.name}` : ''}</h1>
          <p>Продолжай двигаться к офферу мечты</p>
        </div>
      </div>

      <section className="dashboard-hero">
        <div>
          <h2>Готовься к собеседованиям с AI-агентом</h2>
          <p>Практикуй реальные сценарии, получай мгновенную обратную связь и системно улучшай технические навыки.</p>
          <Button className="ui-button--dashboard-cta" onClick={() => navigate('/interviews')}>Начать собеседование</Button>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <svg viewBox="0 0 180 130" role="img">
            <path d="M12 12v92q0 12 14 12h140" />
            <path d="M70 28l65 -15M70 28l28 38M98 66l-42 28" />
            <circle cx="70" cy="28" r="15" /><circle cx="98" cy="66" r="15" /><circle cx="56" cy="94" r="15" />
          </svg>
        </div>
      </section>

      {summaryQuery.isPending && <Skeleton height={120} count={2} />}

      {summaryQuery.isError && (
        <ErrorState
          title="Не удалось загрузить статистику"
          description="Попробуйте обновить данные. Остальные разделы доступны."
          onRetry={() => { void summaryQuery.refetch(); }}
        />
      )}

      {summaryQuery.data && <DashboardContent summary={summaryQuery.data} />}

      <p className="demo-disclaimer">Показатели и рекомендации демонстрационные: данные хранятся в браузере до подключения backend.</p>
    </section>
  );
}
