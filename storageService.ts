import AsyncStorage from '@react-native-async-storage/async-storage';
import { CampaignDraft } from '../types/campaign';

const STORAGE_KEY = 'ai_fundraiser_reels_drafts_v1';

export async function loadDrafts(): Promise<CampaignDraft[]> {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function saveDraft(draft: CampaignDraft): Promise<CampaignDraft[]> {
  const current = await loadDrafts();
  const stamped: CampaignDraft = { ...draft, updatedAt: new Date().toISOString() };
  const withoutExisting = current.filter((item) => item.id !== draft.id);
  const next = [stamped, ...withoutExisting].slice(0, 20);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export async function deleteDraft(id: string): Promise<CampaignDraft[]> {
  const current = await loadDrafts();
  const next = current.filter((item) => item.id !== id);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}
