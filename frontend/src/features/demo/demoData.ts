import type { AuthUser } from '../../core/store/authStore';
import type { ProfileData } from '../profile/api/user.api';

const AUTH_KEY = 'interview-ai-demo-user';
const PROFILE_KEY = 'interview-ai-demo-profile';
const INTERVIEWS_KEY = 'interview-ai-demo-interviews';

export interface DemoInterview {
  id: string;
  role: string;
  level: string;
  topic: string;
  date: string;
  score: number;
  status: 'completed';
  answers: string[];
  questions: string[];
}

export const DEMO_QUESTIONS = [
  { id: 'q1', title: 'Как работает GIL в Python?', topic: 'Python', level: 'Средний', description: 'Объясните назначение Global Interpreter Lock и его влияние на многопоточность.', answer: 'GIL — механизм CPython, который ограничивает выполнение Python-байткода одним потоком одновременно. Он упрощает управление памятью, но ограничивает CPU-bound многопоточность. Для I/O-bound задач потоки полезны, а для CPU-bound часто используют multiprocessing.' },
  { id: 'q2', title: 'Реализация LRU Cache', topic: 'Алгоритмы', level: 'Сложный', description: 'Опишите структуру данных для реализации LRU-кэша с операциями O(1).', answer: 'Обычно используют HashMap и двусвязный список. HashMap даёт доступ к узлу по ключу за O(1), а список позволяет перемещать недавно использованные элементы в начало и удалять самый старый с конца за O(1).' },
  { id: 'q3', title: 'Индексы и планы запросов', topic: 'SQL', level: 'Средний', description: 'Что такое индекс базы данных и как он влияет на выполнение запросов?', answer: 'Индекс — вспомогательная структура, ускоряющая поиск и сортировку. Он занимает место и увеличивает стоимость INSERT, UPDATE и DELETE. План запроса показывает, как СУБД собирается выполнить запрос.' },
  { id: 'q4', title: 'Масштабирование Highload-систем', topic: 'System Design', level: 'Сложный', description: 'Сравните вертикальное и горизонтальное масштабирование.', answer: 'Вертикальное масштабирование увеличивает ресурсы одного узла. Горизонтальное добавляет узлы и требует распределения нагрузки, репликации, балансировки и решения проблем согласованности.' },
  { id: 'q5', title: 'Жизненный цикл React-компонента', topic: 'Frontend', level: 'Средний', description: 'Как работают эффекты в функциональных компонентах React?', answer: 'useEffect синхронизирует компонент с внешними системами. Эффект выполняется после commit, зависимости определяют повторный запуск, а функция очистки вызывается перед повторным эффектом и при размонтировании.' },
  { id: 'q6', title: 'Мониторинг процессов в Linux', topic: 'Linux', level: 'Лёгкий', description: 'Какими средствами можно посмотреть процессы и их ресурсы?', answer: 'Для списка процессов используют ps и top/htop, для дерева — pstree, для сигналов — kill. /proc содержит сведения о процессах и ядре.' },
  { id: 'q7', title: 'Индексы в PostgreSQL', topic: 'SQL', level: 'Средний', description: 'Когда индекс может не использоваться планировщиком?', answer: 'Например, если условие возвращает значительную долю таблицы, статистика устарела, выражение не соответствует индексу или типы требуют преобразования.' },
  { id: 'q8', title: 'Потоки и процессы в Java', topic: 'Java', level: 'Средний', description: 'Чем поток отличается от процесса?', answer: 'Процесс имеет собственное адресное пространство. Потоки одного процесса разделяют память и ресурсы, но имеют собственный стек и состояние выполнения.' },
];

const initialProfile = (user: AuthUser): ProfileData => ({
  id: user.id,
  name: user.name,
  email: user.email,
  telegram: '',
  position: 'Frontend Developer',
  level: 'Junior',
  skills: ['React', 'TypeScript', 'CSS'],
  subscription: 'Free',
  subscriptionExpiresAt: null,
});

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) as T : fallback;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Деморежим продолжает работать в памяти текущей вкладки.
  }
}

export const demoData = {
  getUser(): AuthUser | null {
    return readJson<AuthUser | null>(AUTH_KEY, null);
  },
  saveUser(user: AuthUser): void {
    const previousUser = readJson<AuthUser | null>(AUTH_KEY, null);
    writeJson(AUTH_KEY, user);
    const currentProfile = readJson<ProfileData | null>(PROFILE_KEY, null);
    if (!currentProfile || currentProfile.id !== user.id) writeJson(PROFILE_KEY, initialProfile(user));
    if ((previousUser && previousUser.id !== user.id) || (currentProfile && currentProfile.id !== user.id)) {
      try { window.localStorage.removeItem(INTERVIEWS_KEY); } catch { /* storage unavailable */ }
    }
  },
  clearUser(): void {
    try { window.localStorage.removeItem(AUTH_KEY); } catch { /* storage unavailable */ }
  },
  getProfile(): ProfileData | null {
    return readJson<ProfileData | null>(PROFILE_KEY, null);
  },
  saveProfile(profile: ProfileData): void {
    writeJson(PROFILE_KEY, profile);
  },
  getInterviews(): DemoInterview[] {
    return readJson<DemoInterview[]>(INTERVIEWS_KEY, []);
  },
  saveInterview(interview: DemoInterview): void {
    const current = this.getInterviews();
    writeJson(INTERVIEWS_KEY, [interview, ...current]);
  },
  clearInterviews(): void {
    try { window.localStorage.removeItem(INTERVIEWS_KEY); } catch { /* storage unavailable */ }
  },
};
