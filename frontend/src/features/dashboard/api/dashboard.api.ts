import { apiRequest } from '../../../core/api/client';
import { env } from '../../../core/config/env';
import { demoData } from '../../demo/demoData';

export interface DashboardStats {
  totalInterviews: number;
  averageScore: number | null;
  practiceMinutes: number;
  progressPercent: number;
}

export interface RecentInterview {
  id: string;
  role: string;
  date: string;
  score: number | null;
  status: 'completed' | 'in_progress';
}

export interface DashboardSummary {
  stats: DashboardStats;
  recentInterviews: RecentInterview[];
  recommendations: string[];
}

export const dashboardApi = {
  async getSummary(): Promise<DashboardSummary> {
    if (!env.useMockData) return apiRequest<DashboardSummary>('/dashboard/summary');
    await new Promise((resolve) => window.setTimeout(resolve, 220));
    const interviews = demoData.getInterviews();
    const average = interviews.length
      ? interviews.reduce((sum, item) => sum + item.score, 0) / interviews.length
      : null;
    return {
      stats: {
        totalInterviews: interviews.length,
        averageScore: average === null ? null : Number(average.toFixed(1)),
        practiceMinutes: interviews.length * 18,
        progressPercent: Math.min(100, interviews.length * 8),
      },
      recentInterviews: interviews.slice(0, 5).map((item) => ({
        id: item.id,
        role: item.role,
        date: item.date,
        score: item.score,
        status: 'completed',
      })),
      recommendations: interviews.length
        ? ['Повторить вопросы с низкой уверенностью', 'Продолжить практику по выбранному стеку', 'Пройти ещё одно собеседование']
        : ['Пройти первое пробное собеседование', 'Изучить базу технических вопросов', 'Заполнить профиль и указать свой стек'],
    };
  },
};
