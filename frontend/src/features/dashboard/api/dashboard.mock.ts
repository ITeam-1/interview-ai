import type { DashboardSummary } from './dashboard.api';

// Демо-данные из макета. Используются только в dev при VITE_USE_MOCK_DATA=true.
export const DEMO_DASHBOARD: DashboardSummary = {
  stats: {
    totalInterviews: 12,
    averageScore: 7.8,
    practiceMinutes: 504,
    progressPercent: 62,
  },
  recentInterviews: [
    { id: 'demo-1', role: 'Python Backend Developer', date: '2026-09-22T12:00:00Z', score: 8.2, status: 'completed' },
    { id: 'demo-2', role: 'Java Developer', date: '2026-09-19T12:00:00Z', score: 6.9, status: 'in_progress' },
  ],
  recommendations: [
    'Повторить System Design для Highload',
    'Пройти тест по SQL: Индексы',
    'Закрыть пробелы: Concurrency в Java',
  ],
};
