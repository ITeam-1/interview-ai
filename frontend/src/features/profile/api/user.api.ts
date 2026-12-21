import { apiRequest } from '../../../core/api/client';
import { env } from '../../../core/config/env';
import { demoData } from '../../demo/demoData';

export interface ProfileData {
  id: string;
  name: string;
  email: string;
  telegram: string;
  position: string;
  level: 'Junior' | 'Middle' | 'Senior' | '';
  skills: string[];
  subscription: string;
  subscriptionExpiresAt: string | null;
}

export type UpdateProfilePayload = Pick<ProfileData, 'name' | 'telegram' | 'position' | 'level' | 'skills'>;

function delay(): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, 180));
}

export const userApi = {
  async getProfile(): Promise<ProfileData> {
    if (!env.useMockData) return apiRequest<ProfileData>('/users/me');
    await delay();
    const profile = demoData.getProfile();
    if (!profile) throw new Error('Профиль не найден. Перезайдите в демо-аккаунт.');
    return profile;
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<ProfileData> {
    if (!env.useMockData) return apiRequest<ProfileData>('/users/me', { method: 'PATCH', json: payload });
    await delay();
    const current = demoData.getProfile();
    if (!current) throw new Error('Профиль не найден.');
    const updated = { ...current, ...payload };
    demoData.saveProfile(updated);
    return updated;
  },
};
