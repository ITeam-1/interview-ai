import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '../../../core/auth/useAuth';
import { userApi, type ProfileData, type UpdateProfilePayload } from '../api/user.api';
import { Button, Card, CardHeader, ErrorState, Input, Loader, Select, useToast } from '../../../ui';
import '../profile.css';

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const ALLOWED_AVATAR_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const MAX_SKILLS = 20;
const MAX_SKILL_LENGTH = 32;
const MAX_POSITION_LENGTH = 100;
// Telegram username: 5–32 символа, начинается с буквы, далее латиница, цифры и «_». Символ «@» необязателен.
const TELEGRAM_PATTERN = /^@?[A-Za-z][A-Za-z0-9_]{4,31}$/;

// Черновик формы: все поля строками, чтобы ввод не конфликтовал с типами API.
interface ProfileDraft {
  name: string;
  telegram: string;
  position: string;
  level: ProfileData['level'];
  skills: string;
}

type ProfileErrors = Partial<Record<keyof ProfileDraft, string>>;

function toDraft(profile: ProfileData): ProfileDraft {
  return {
    name: profile.name,
    telegram: profile.telegram,
    position: profile.position,
    level: profile.level,
    skills: profile.skills.join(', '),
  };
}

function parseSkills(value: string): string[] {
  return value.split(',').map((skill) => skill.trim()).filter(Boolean);
}

function validateDraft(draft: ProfileDraft): ProfileErrors {
  const errors: ProfileErrors = {};
  const name = draft.name.trim();
  const telegram = draft.telegram.trim();
  const skills = parseSkills(draft.skills);

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Имя должно содержать от 2 до 100 символов.';
  }
  if (telegram && !TELEGRAM_PATTERN.test(telegram)) {
    errors.telegram = 'Укажите username Telegram: 5–32 символа, латиница, цифры и «_».';
  }
  if (draft.position.trim().length > MAX_POSITION_LENGTH) {
    errors.position = `Не более ${MAX_POSITION_LENGTH} символов.`;
  }
  if (!draft.level) {
    errors.level = 'Выберите уровень.';
  }
  if (skills.length > MAX_SKILLS) {
    errors.skills = `Не более ${MAX_SKILLS} навыков.`;
  } else if (skills.some((skill) => skill.length > MAX_SKILL_LENGTH)) {
    errors.skills = `Длина одного навыка — не более ${MAX_SKILL_LENGTH} символов.`;
  }

  return errors;
}

function PageHeading() {
  return (
    <div className="page-heading">
      <div><h1>Профиль</h1><p>Управляй личными данными и настройками подготовки</p></div>
    </div>
  );
}

export function ProfilePage() {
  const { user, setSession } = useAuth();
  const queryClient = useQueryClient();
  const { showToast } = useToast();

  const profileQuery = useQuery({
    queryKey: ['profile', user?.id],
    queryFn: userApi.getProfile,
    retry: false,
  });

  // draft === null означает «форма совпадает с данными сервера».
  const [draft, setDraft] = useState<ProfileDraft | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const updateMutation = useMutation({
    mutationFn: userApi.updateProfile,
    onSuccess: (updated) => {
      queryClient.setQueryData(['profile', user?.id], updated);
      setDraft(null);
      setSubmitted(false);
      if (user) setSession({ ...user, name: updated.name, email: updated.email });
      showToast('Профиль сохранён.', 'success');
    },
    onError: (error) => {
      showToast(error instanceof Error ? error.message : 'Не удалось сохранить профиль.', 'error');
    },
  });

  if (profileQuery.isPending) {
    return (
      <section className="page-section">
        <PageHeading />
        <Loader label="Загружаем профиль..." />
      </section>
    );
  }

  // Форма недоступна, пока профиль не загружен: иначе сохранение отправило бы пустые значения
  // и перезаписало бы реальные данные пользователя на сервере.
  if (profileQuery.isError || !profileQuery.data) {
    return (
      <section className="page-section">
        <PageHeading />
        <ErrorState
          title="Не удалось загрузить профиль"
          description="Чтобы не перезаписать сохранённые данные пустыми значениями, форма временно недоступна."
          onRetry={() => { void profileQuery.refetch(); }}
        />
      </section>
    );
  }

  const profile = profileQuery.data;
  const form: ProfileDraft = draft ?? toDraft(profile);
  const validation = validateDraft(form);
  const errors: ProfileErrors = submitted ? validation : {};
  const isDirty = draft !== null;

  function updateDraft<K extends keyof ProfileDraft>(key: K, value: ProfileDraft[K]) {
    setDraft({ ...form, [key]: value });
  }

  function resetDraft() {
    setDraft(null);
    setSubmitted(false);
  }

  function handleAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    // Сбрасываем значение, чтобы можно было снова выбрать тот же файл.
    event.target.value = '';
    if (!file) return;

    if (!ALLOWED_AVATAR_TYPES.includes(file.type)) {
      showToast('Допустимы только файлы PNG, JPG и WebP.', 'error');
      return;
    }
    if (file.size > MAX_AVATAR_BYTES) {
      showToast('Размер изображения не должен превышать 2 МБ.', 'error');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAvatarPreview(typeof reader.result === 'string' ? reader.result : null);
    };
    reader.readAsDataURL(file);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (!isDirty) {
      showToast('Нет изменений для сохранения.', 'info');
      return;
    }
    if (Object.keys(validation).length > 0) return;

    const payload: UpdateProfilePayload = {
      name: form.name.trim(),
      telegram: form.telegram.trim(),
      position: form.position.trim(),
      level: form.level,
      skills: parseSkills(form.skills),
    };
    updateMutation.mutate(payload);
  }

  const displayName = profile.name || user?.name || 'Пользователь';

  return (
    <section className="page-section">
      <PageHeading />

      <div className="profile-layout">
        <Card className="profile-identity">
          <div className="profile-avatar">
            {avatarPreview
              ? <img src={avatarPreview} alt="Предпросмотр аватара" />
              : <span>{displayName.slice(0, 1).toUpperCase()}</span>}
          </div>
          <h2>{displayName}</h2>
          <p>{profile.position || 'Специализация не указана'}</p>
          <label className="avatar-upload">
            Изменить аватар
            <input type="file" accept="image/png,image/jpeg,image/webp" onChange={handleAvatarChange} />
          </label>
          <small>PNG, JPG или WebP, до 2 МБ</small>
          {avatarPreview && <small>Предпросмотр только в этой вкладке: сохранение аватара появится после поддержки загрузки файлов на backend.</small>}
        </Card>

        <div className="profile-sections">
          <form onSubmit={handleSubmit} noValidate>
            <Card>
              <CardHeader title="Личные данные" />
              <div className="profile-fields">
                <Input label="Имя" value={form.name} onChange={(event) => updateDraft('name', event.target.value)} error={errors.name} maxLength={100} autoComplete="name" required />
                <Input label="Email" type="email" value={profile.email} disabled />
                <Input label="Telegram" placeholder="@username" value={form.telegram} onChange={(event) => updateDraft('telegram', event.target.value)} error={errors.telegram} />
              </div>
            </Card>

            <Card>
              <CardHeader title="Настройки специализации" />
              <div className="profile-fields">
                <Input label="Желаемая должность" placeholder="Например, Python Backend Developer" value={form.position} onChange={(event) => updateDraft('position', event.target.value)} error={errors.position} />
                <Select
                  label="Уровень"
                  value={form.level}
                  required
                  error={errors.level}
                  onChange={(event) => updateDraft('level', event.target.value as ProfileData['level'])}
                  options={[
                    { label: 'Junior', value: 'Junior' },
                    { label: 'Middle', value: 'Middle' },
                    { label: 'Senior', value: 'Senior' },
                  ]}
                />
                <Input label="Ключевые навыки / стек" placeholder="React, Docker, PostgreSQL" value={form.skills} onChange={(event) => updateDraft('skills', event.target.value)} error={errors.skills} hint="Перечисляйте навыки через запятую." />
              </div>
            </Card>

            <Card className="subscription-card">
              <div>
                <h3>Подписка и тариф</h3>
                <p>Тариф: <strong>{profile.subscription}</strong>{profile.subscriptionExpiresAt ? ` · до ${profile.subscriptionExpiresAt}` : ''}</p>
              </div>
              <Button type="button" variant="secondary" disabled>Управлять подпиской</Button>
            </Card>

            <div className="profile-save-row">
              {isDirty && <Button type="button" variant="ghost" onClick={resetDraft} disabled={updateMutation.isPending}>Отменить</Button>}
              <Button type="submit" loading={updateMutation.isPending} disabled={!isDirty}>Сохранить изменения</Button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
