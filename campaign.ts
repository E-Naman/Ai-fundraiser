export type ScreenRoute = 'home' | 'create' | 'editor' | 'preview';

export type CampaignCategory =
  | 'medical'
  | 'education'
  | 'animals'
  | 'disaster'
  | 'community';

export type ReelTone = 'urgent' | 'hopeful' | 'warm' | 'inspiring';

export interface ReelScene {
  id: string;
  order: number;
  label: string;
  durationSec: number;
  caption: string;
  voiceover: string;
  visualPrompt: string;
  mediaUri?: string;
  accentColor: string;
}

export interface CampaignDraft {
  id: string;
  title: string;
  category: CampaignCategory;
  goalAmount: number;
  raisedAmount: number;
  currency: string;
  tone: ReelTone;
  language: string;
  summary: string;
  donationUrl: string;
  ctaText: string;
  hook: string;
  hashtags: string[];
  scenes: ReelScene[];
  updatedAt: string;
}

export interface FundraiserTemplate {
  id: string;
  category: CampaignCategory;
  title: string;
  subtitle: string;
  defaultTone: ReelTone;
  defaultCta: string;
  accentColor: string;
  suggestedHook: string;
}

export interface ReelRenderJob {
  jobId: string;
  status: 'queued' | 'rendering' | 'ready' | 'demo';
  videoUrl?: string;
  message: string;
}
