import { BrowserRouter, Navigate, Route, Routes } from 'react-router';

import { ProtectedRoute } from './ProtectedRoute';
import { AppLayout } from '../../layout/AppLayout';
import { AuthLayout } from '../../layout/AuthLayout';
import { LoginPage } from '../../features/auth/pages/LoginPage';
import { RegisterPage } from '../../features/auth/pages/RegisterPage';
import { DashboardPage } from '../../features/dashboard/pages/DashboardPage';
import { ProfilePage } from '../../features/profile/pages/ProfilePage';
import { SetupPage } from '../../features/interview/pages/SetupPage';
import { SessionPage } from '../../features/interview/pages/SessionPage';
import { ResultPage } from '../../features/interview/pages/ResultPage';
import { HistoryPage } from '../../features/interview/pages/HistoryPage';
import { QuestionsListPage } from '../../features/questions/pages/QuestionsListPage';
import { QuestionDetailPage } from '../../features/questions/pages/QuestionDetailPage';
import { LearningPage } from '../../features/questions/pages/LearningPage';
import { ProgressPage } from '../../features/progress/pages/ProgressPage';
import { PlaceholderPage } from '../../shared/components/PlaceholderPage';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
        </Route>

        <Route element={<ProtectedRoute redirectTo="/register" />}>
          <Route element={<AppLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="/profile" element={<ProfilePage />} />

            <Route path="/interviews" element={<SetupPage />} />
            <Route path="/interviews/session" element={<SessionPage />} />
            <Route path="/interviews/history" element={<HistoryPage />} />
            <Route path="/interviews/result/:id" element={<ResultPage />} />

            <Route path="/questions" element={<QuestionsListPage />} />
            <Route path="/questions/learning" element={<LearningPage />} />
            <Route path="/questions/:id" element={<QuestionDetailPage />} />

            <Route path="/progress" element={<ProgressPage />} />

            <Route element={<ProtectedRoute roles={['admin']} />}>
              <Route path="/admin/*" element={<PlaceholderPage title="Панель администратора" />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
