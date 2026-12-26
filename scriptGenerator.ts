import { CampaignCategory, CampaignDraft, ReelScene, ReelTone } from '../types/campaign';

const API_BASE = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') || '';

const CATEGORY_COLORS: Record<CampaignCategory, string[]> = {
  medical: ['#E11D48', '#BE123C', '#0F172A', '#15803D'],
  education: ['#2563EB', '#1D4ED8', '#0F172A', '#0F766E'],
  animals: ['#D97706', '#B45309', '#1F2937', '#15803D'],
  disaster: ['#0F766E', '#115E59', '#0F172A', '#E11D48'],
  community: ['#7C3AED', '#6D28D9', '#0F172A', '#0F766E'],
};

const TONE_OPENERS: Record<ReelTone, string> = {
  urgent: 'We need your help right now:',
  hopeful: 'Together, we can change this story:',
  warm: 'A little kindness goes a long way:',
  inspiring: 'Be part of real impact today:',
};

export interface GenerateScriptInput {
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
  mediaUris?: string[];
}

function buildLocalDraft(input: GenerateScriptInput): CampaignDraft {
  const palette = CATEGORY_COLORS[input.category];
  const opener = TONE_OPENERS[input.tone];
  const remaining = Math.max(0, input.goalAmount - input.raisedAmount);
  const formattedGoal = `${input.currency}${input.goalAmount.toLocaleString()}`;
  const formattedRemaining = `${input.currency}${remaining.toLocaleString()}`;
  const shortSummary = input.summary.trim() || `Support ${input.title} and help reach our goal.`;

  const hook = `${opener} ${input.title}`;
  const media = input.mediaUris || [];

  const scenes: ReelScene[] = [
    {
      id: 'scene-1',
      order: 1,
      label: 'Hook',
      durationSec: 4,
      caption: input.title,
      voiceover: `${opener} ${input.title}.`,
      visualPrompt: `Vertical 9:16 candid opening shot representing ${input.title}, warm natural light, space for bold top caption`,
      mediaUri: media[0],
      accentColor: palette[0],
    },
    {
      id: 'scene-2',
      order: 2,
      label: 'The Story',
      durationSec: 6,
      caption: shortSummary.slice(0, 95),
      voiceover: shortSummary,
      visualPrompt: `Emotional documentary close-up illustrating ${input.category} fundraiser impact, slow push-in camera`,
      mediaUri: media[1],
      accentColor: palette[1],
    },
    {
      id: 'scene-3',
      order: 3,
      label: 'The Goal',
      durationSec: 5,
      caption: `${formattedRemaining} still needed of ${formattedGoal}`,
      voiceover: `We are raising ${formattedGoal}. Right now, ${formattedRemaining} is still needed to reach our target.`,
      visualPrompt: `Clean vertical graphic background with soft motion for donation progress counter and milestone text`,
      mediaUri: media[2],
      accentColor: palette[2],
    },
    {
      id: 'scene-4',
      order: 4,
      label: 'Call to Action',
      durationSec: 5,
      caption: input.ctaText || 'Donate or share today',
      voiceover: `${input.ctaText || 'Donate or share today'}. Every single contribution and repost helps move us closer.`,
      visualPrompt: `Uplifting closing frame with hands raised or hopeful community light, clean lower-third area for link CTA`,
      mediaUri: media[3],
      accentColor: palette[3],
    },
  ];

  const cleanTag = input.category.replace(/[^a-z0-9]/gi, '');
  return {
    id: `draft-${Date.now()}`,
    title: input.title.trim(),
    category: input.category,
    goalAmount: input.goalAmount,
    raisedAmount: input.raisedAmount,
    currency: input.currency,
    tone: input.tone,
    language: input.language,
    summary: shortSummary,
    donationUrl: input.donationUrl.trim(),
    ctaText: input.ctaText.trim() || 'Donate & share today',
    hook,
    hashtags: [`#${cleanTag}`, '#Fundraiser', '#MakeADifference', '#ShareToHelp', '#CommunityImpact'],
    scenes,
    updatedAt: new Date().toISOString(),
  };
}

export async function generateFundraiserDraft(
  input: GenerateScriptInput
): Promise<CampaignDraft> {
  if (!API_BASE) {
    return buildLocalDraft(input);
  }

  try {
    const response = await fetch(`${API_BASE}/api/script`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });

    if (!response.ok) {
      throw new Error(`Proxy error ${response.status}`);
    }

    const data = await response.json();
    const fallback = buildLocalDraft(input);
    return {
      ...fallback,
      hook: data.hook || fallback.hook,
      hashtags: Array.isArray(data.hashtags) && data.hashtags.length ? data.hashtags : fallback.hashtags,
      scenes: Array.isArray(data.scenes) && data.scenes.length ? data.scenes : fallback.scenes,
    };
  } catch {
    return buildLocalDraft(input);
  }
}
