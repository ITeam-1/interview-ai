import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { authApi } from '../../../core/auth/auth.api';
import { useAuth } from '../../../core/auth/useAuth';
import { Button, Input, PasswordInput, useToast } from '../../../ui';
import '../auth.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setSession } = useAuth();
  const { showToast } = useToast();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setError('Заполните email и пароль.');
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Введите корректный email.');
      return;
    }

    setLoading(true);
    try {
      const user = await authApi.login({ email: trimmedEmail, password, rememberMe });
      // Редирект на исходную страницу выполняет AuthLayout по location.state.from.
      setSession(user);
      showToast('Вы успешно вошли в систему.', 'success');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Не удалось войти. Попробуйте ещё раз.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="auth-card">
      <h1>Войти в систему</h1>
      <p className="auth-description">Введи свои данные для доступа к AI-тренажёру</p>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Input label="Email" type="email" placeholder="name@company.com" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        <PasswordInput label="Пароль" placeholder="Введите пароль" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        <div className="auth-options">
          <label className="checkbox-label">
            <input type="checkbox" checked={rememberMe} onChange={(event) => setRememberMe(event.target.checked)} />
            <span>Запомнить меня</span>
          </label>
          <button type="button" className="text-button" onClick={() => showToast('Восстановление пароля пока не подключено к backend.', 'info')}>Забыли пароль?</button>
        </div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <Button type="submit" fullWidth loading={loading}>Войти</Button>
      </form>
      <div className="auth-divider"><span>или</span></div>
      <Button variant="secondary" fullWidth disabled>Войти через GitHub</Button>
      <Button variant="secondary" fullWidth disabled>Войти через Google</Button>
      <p className="auth-switch">Ещё нет аккаунта? <Link to="/register">Зарегистрироваться</Link></p>
      <p className="auth-note">Вход через GitHub и Google станет доступен после настройки OAuth на backend.</p>
    </section>
  );
}