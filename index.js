require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

app.get('/health', (_req, res) => {
  res.json({ ok: true, service: 'ai-fundraiser-reels-server' });
});

app.post('/api/script', async (req, res) => {
  const { title, category, goalAmount, raisedAmount, currency, tone, summary, ctaText } = req.body || {};

  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }

  // Hook your LLM SDK here using process.env.GEMINI_API_KEY to return dynamic JSON scenes.
  const remaining = Math.max(0, (Number(goalAmount) || 0) - (Number(raisedAmount) || 0));
  return res.json({
    hook: `${title} — every share and gift moves us closer.`,
    hashtags: [`#${category || 'fundraiser'}`, '#Fundraiser', '#CommunityImpact', '#ShareToHelp'],
    scenes: [
      {
        id: 'scene-1',
        order: 1,
        label: 'Hook',
        durationSec: 4,
        caption: title,
        voiceover: `${title}. Here is why this ${tone || 'urgent'} fundraiser matters right now.`,
        visualPrompt: `Vertical 9:16 opening shot for ${title}, warm natural lighting`,
        accentColor: '#E11D48',
      },
      {
        id: 'scene-2',
        order: 2,
        label: 'The Story',
        durationSec: 6,
        caption: (summary || 'Your support delivers direct help where it is needed most.').slice(0, 95),
        voiceover: summary || 'Your support delivers direct help where it is needed most.',
        visualPrompt: `Documentary-style vertical scene showing ${category || 'community'} support`,
        accentColor: '#BE123C',
      },
      {
        id: 'scene-3',
        order: 3,
        label: 'The Goal',
        durationSec: 5,
        caption: `${currency || '₹'}${remaining.toLocaleString()} left to reach our goal`,
        voiceover: `We still need ${currency || '₹'}${remaining.toLocaleString()} to reach our target.`,
        visualPrompt: 'Minimal vertical motion background with room for a goal progress bar',
        accentColor: '#0F172A',
      },
      {
        id: 'scene-4',
        order: 4,
        label: 'Call to Action',
        durationSec: 5,
        caption: ctaText || 'Donate & share today',
        voiceover: `${ctaText || 'Donate & share today'}. Thank you for standing with us.`,
        visualPrompt: 'Hopeful vertical closing frame with clear lower-third text area',
        accentColor: '#15803D',
      },
    ],
  });
});

app.post('/api/voiceover', async (req, res) => {
  const { text } = req.body || {};
  if (!text) {
    return res.status(400).json({ error: 'text is required' });
  }
  if (!process.env.TTS_API_KEY) {
    return res.json({
      mode: 'demo',
      message: 'Set TTS_API_KEY in server/.env to enable AI voiceover audio generation.',
    });
  }
  return res.json({
    mode: 'live',
    message: 'TTS provider hook ready—connect your audio synthesis SDK and return audioUrl.',
  });
});

app.post('/api/render-reel', async (req, res) => {
  const { draft } = req.body || {};
  if (!draft) {
    return res.status(400).json({ error: 'draft is required' });
  }
  return res.json({
    jobId: `reel-${Date.now()}`,
    status: 'queued',
    message: process.env.VIDEO_PROVIDER_API_KEY
      ? 'Render job accepted. Poll your video provider webhook for the finished MP4 URL.'
      : 'Server received draft. Add VIDEO_PROVIDER_API_KEY or wire FFmpeg to export MP4 reels.',
  });
});

app.listen(PORT, () => {
  console.log(`AI Fundraiser Reels server running on http://localhost:${PORT}`);
});
