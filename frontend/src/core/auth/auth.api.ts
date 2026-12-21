import { apiRequest } from '../api/client';
import { env } from '../config/env';
import type { AuthUser } from '../store/authStore';
import { demoData } from '../../features/demo/demoData';

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

interface AuthResponse { user: AuthUser }

function unwrapUser(response: AuthUser | AuthResponse): AuthUser {
  return 'user' in response ? response.user : response;
}

function delay(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 180));
}

export const authApi = {
  async login(payload: LoginPayload): Promise<AuthUser> {
    if (!env.useMockData) {
      const response = await apiRequest<AuthUser | AuthResponse>('/auth/login', { method: 'POST', json: payload });
      return unwrapUser(response);
    }
    await delay();
    const saved = demoData.getUser();
    const savedProfile = demoData.getProfile();
    if (saved && saved.email.toLowerCase() !== payload.email.toLowerCase()) {
      throw new Error('В деморежиме доступен только зарегистрированный email. Выйдите из аккаунта или создайте новый.');
    }
    if (!saved && savedProfile && savedProfile.email.toLowerCase() !== payload.email.toLowerCase()) {
      throw new Error('В деморежиме доступен только зарегистрированный email. Создайте новый аккаунт после очистки демоданных.');
    }
    const user: AuthUser = saved ?? (savedProfile ? {
      id: savedProfile.id,
      email: savedProfile.email,
      name: savedProfile.name,
      role: 'user',
    } : {
      id: `demo-${Date.now()}`,
      email: payload.email,
      name: payload.email.split('@')[0],
      role: 'user',
    });
    demoData.saveUser(user);
    return user;
  },

  async register(payload: RegisterPayload): Promise<AuthUser> {
    if (!env.useMockData) {
      const response = await apiRequest<AuthUser | AuthResponse>('/auth/register', { method: 'POST', json: payload });
      return unwrapUser(response);
    }
    await delay();
    const saved = demoData.getUser();
    const savedProfile = demoData.getProfile();
    if (saved?.email.toLowerCase() === payload.email.toLowerCase() || savedProfile?.email.toLowerCase() === payload.email.toLowerCase()) {
      throw new Error('Пользователь с таким email уже зарегистрирован. Войдите в существующий аккаунт.');
    }
    const user: AuthUser = {
      id: `demo-${Date.now()}`,
      email: payload.email,
      name: payload.name,
      role: 'user',
    };
    demoData.saveUser(user);
    return user;
  },

  async me(): Promise<AuthUser> {
    if (!env.useMockData) {
      const response = await apiRequest<AuthUser | AuthResponse>('/auth/me');
      return unwrapUser(response);
    }
    await delay();
    const user = demoData.getUser();
    if (!user) throw new Error('Демо-сессия не найдена.');
    return user;
  },

  async logout(): Promise<void> {
    if (!env.useMockData) {
      await apiRequest<void>('/auth/logout', { method: 'POST' });
      return;
    }
    await delay();
    demoData.clearUser();
  },
};
