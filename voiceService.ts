const API_BASE = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') || '';

export interface VoiceoverResult {
  audioUrl?: string;
  mode: 'live' | 'demo';
  message: string;
}

export async function synthesizeVoiceover(
  scriptText: string,
  language: string
): Promise<VoiceoverResult> {
  if (!API_BASE) {
    return {
      mode: 'demo',
      message: 'Connect server/.env TTS key to generate studio AI narration.',
    };
  }

  const response = await fetch(`${API_BASE}/api/voiceover`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: scriptText, language }),
  });

  if (!response.ok) {
    throw new Error('Voiceover synthesis failed');
  }

  const data = await response.json();
  return {
    audioUrl: data.audioUrl,
    mode: 'live',
    message: data.message || 'Voiceover generated.',
  };
}
