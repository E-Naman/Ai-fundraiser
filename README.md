# AI Fundraiser Reels (Mobile)

A cross-platform **React Native (Expo + TypeScript)** mobile app repository for creating 9:16 vertical **AI fundraiser reels**—complete with campaign script generation, storyboard scene editing, voiceover & caption hooks, vertical preview, and an optional Express backend proxy for live AI video/audio APIs.

## Features

- **Campaign Templates**: Pre-built templates for medical emergencies, education, animal rescue, disaster relief, and community drives.
- **AI Script & Storyboard Generator**: Generates a high-retention hook, 4-scene vertical storyboard, on-screen captions, voiceover narration, CTA, and hashtags. Works out of the box in **demo/offline mode** and switches automatically to your backend proxy when `EXPO_PUBLIC_API_URL` is configured.
- **Scene-by-Scene Editor**: Edit hook text, narration, visual prompts, duration, and tone before rendering.
- **9:16 Reel Preview & Share**: Animated vertical reel preview player with auto-advancing scenes, progress bar, captions overlay, donation goal tracker badge, and native share sheet export.
- **Local Drafts**: Save and resume fundraiser campaigns locally with AsyncStorage.
- **Backend Proxy (`server/`)**: Node.js + Express starter wired for Gemini/OpenAI script generation, TTS voiceover, and cloud reel rendering (with optional local FFmpeg composition).

## Quick Start (Mobile App)

```bash
cd ai-fundraiser-reels-mobile
npm install
cp .env.example .env
npx expo start
```

Scan the QR code with **Expo Go** on Android or iOS, or press `a` / `i` to open an emulator.

## Optional: Run the AI Backend Proxy

```bash
cd server
npm install
cp .env.example .env
# Add your API keys in server/.env
npm start
```

Then set `EXPO_PUBLIC_API_URL=http://<YOUR_LOCAL_IP>:4000` in the root `.env` so the mobile app connects to the live proxy instead of local demo generation.

## Project Structure

```text
ai-fundraiser-reels-mobile/
├── App.tsx                         # App entry & screen navigation
├── app.json                        # Expo config (portrait, permissions)
├── package.json                    # Mobile dependencies
├── tsconfig.json                   # TypeScript config
├── src/
│   ├── types/campaign.ts           # Campaign, Scene, ReelJob types
│   ├── theme/colors.ts             # Shared palette & spacing tokens
│   ├── data/templates.ts           # Fundraiser reel templates
│   ├── services/
│   │   ├── scriptGenerator.ts      # AI script & hook generation (API + fallback)
│   │   ├── voiceService.ts         # AI voiceover synthesis client
│   │   ├── videoService.ts         # 9:16 reel render job client
│   │   └── storageService.ts       # Local AsyncStorage drafts
│   ├── components/
│   │   ├── TemplateCard.tsx        # Selectable template card
│   │   ├── StoryboardTimeline.tsx  # Scene duration & script strip
│   │   └── ProgressBadge.tsx       # Donation goal progress indicator
│   └── screens/
│       ├── HomeScreen.tsx          # Templates & saved drafts
│       ├── CreateCampaignScreen.tsx# Campaign inputs & tone selector
│       ├── ScriptEditorScreen.tsx  # Edit AI-generated scenes & captions
│       └── ReelPreviewScreen.tsx   # Vertical 9:16 preview & share
└── server/
    ├── package.json
    ├── .env.example
    └── index.js                    # Express API proxy for AI pipelines
```

## Notes

- Default app mode runs locally with deterministic template-based script generation so you can test the full UI flow immediately without API keys.
- Live AI video rendering, TTS voiceovers, and payment/donation links require connecting your own provider keys in `server/.env`.
