import { CampaignDraft, ReelRenderJob } from '../types/campaign';

const API_BASE = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') || '';

export async function requestReelRender(draft: CampaignDraft): Promise<ReelRenderJob> {
  if (!API_BASE) {
    return {
      jobId: `demo-${Date.now()}`,
      status: 'demo',
      message: 'Previewing locally. Configure EXPO_PUBLIC_API_URL and server keys to export an MP4 reel.',
    };
  }

  try {
    const response = await fetch(`${API_BASE}/api/render-reel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ draft }),
    });

    if (!response.ok) {
      throw new Error(`Render request failed (${response.status})`);
    }

    const data = await response.json();
    return {
      jobId: data.jobId,
      status: data.status || 'queued',
      videoUrl: data.videoUrl,
      message: data.message || 'Reel render job queued.',
    };
  } catch {
    return {
      jobId: `demo-${Date.now()}`,
      status: 'demo',
      message: 'Backend unavailable—using local storyboard preview.',
    };
  }
}
