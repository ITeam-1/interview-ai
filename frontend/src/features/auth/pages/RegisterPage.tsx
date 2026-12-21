import { useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { authApi } from '../../../core/auth/auth.api';
import { useAuth } from '../../../core/auth/useAuth';
import { Button, Input, PasswordInput, useToast } from '../../../ui';
import '../auth.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_MIN = 2;
const NAME_MAX = 100;
const PASSWORD_MIN = 8;
// bcrypt учитывает только первые 72 байта пароля, поэтому длиннее принимать нельзя.
const PASSWORD_MAX = 72;

export function RegisterPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { setSession } = useAuth();
  const { showToast } = useToast();

  function validate(): string | null {
    const trimmedName = name.trim();
    if (trimmedName.length < NAME_MIN || trimmedName.length > NAME_MAX) {
      return `Имя должно содержать от ${NAME_MIN} до ${NAME_MAX} символов.`;
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      return 'Введите корректный email.';
    }
    if (password.length < PASSWORD_MIN) {
      return `Пароль должен содержать не менее ${PASSWORD_MIN} символов.`;
    }
    if (password.length > PASSWORD_MAX) {
      return `Пароль должен содержать не более ${PASSWORD_MAX} символов.`;
    }
    if (password !== confirmPassword) {
      return 'Пароли не совпадают.';
    }
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const user = await authApi.register({ name: name.trim(), email: email.trim(), password });
      // Редирект выполняет AuthLayout: после регистрации пользователь попадает на главную.
      setSession(user);
      showToast('Аккаунт успешно создан.', 'success');
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : 'Не удалось создать аккаунт.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-register-layout">
      <div className="auth-register-visual" aria-hidden="true">
        <svg viewBox="0 0 360 300">
          <path d="M24 24v220q0 20 20 20h292" />
          <path d="M145 70l110 -28M145 70l65 95M210 165l-100 55" />
          <circle cx="145" cy="70" r="38" /><circle cx="210" cy="165" r="38" /><circle cx="110" cy="220" r="38" />
        </svg>
        <h2>Твой персональный AI-тренажер технических собеседований</h2>
      </div>
      <section className="auth-card auth-card--register">
      <h1>Создать аккаунт</h1>
      <p className="auth-description">Начни подготовку к техническим собеседованиям с AI уже сегодня</p>
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <Input label="Имя" placeholder="Введите ваше имя" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={NAME_MAX} required />
        <Input label="Email" type="email" placeholder="name@company.com" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required />
        <PasswordInput label="Пароль" placeholder="Не менее 8 символов" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" maxLength={PASSWORD_MAX} required />
        <PasswordInput label="Повторите пароль" placeholder="Повторите пароль" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" maxLength={PASSWORD_MAX} required />
        {error && <p className="form-error" role="alert">{error}</p>}
        <Button type="submit" fullWidth loading={loading}>Создать аккаунт</Button>
      </form>
      <div className="auth-divider"><span>или</span></div>
      <Button variant="secondary" fullWidth disabled>Регистрация через GitHub</Button>
      <Button variant="secondary" fullWidth disabled>Регистрация через Google</Button>
      <p className="auth-switch">Уже есть аккаунт? <Link to="/login">Войти</Link></p>
      <p className="auth-note">Сейчас регистрация работает локально в демонстрационном режиме.</p>
      </section>
    </div>
  );
}
