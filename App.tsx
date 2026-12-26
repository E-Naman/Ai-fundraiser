import React, { useEffect, useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { CampaignDraft, FundraiserTemplate, ScreenRoute } from './src/types/campaign';
import { HomeScreen } from './src/screens/HomeScreen';
import { CreateCampaignScreen } from './src/screens/CreateCampaignScreen';
import { ScriptEditorScreen } from './src/screens/ScriptEditorScreen';
import { ReelPreviewScreen } from './src/screens/ReelPreviewScreen';
import { loadDrafts, saveDraft, deleteDraft } from './src/services/storageService';

export default function App() {
  const [route, setRoute] = useState<ScreenRoute>('home');
  const [selectedTemplate, setSelectedTemplate] = useState<FundraiserTemplate | null>(null);
  const [activeDraft, setActiveDraft] = useState<CampaignDraft | null>(null);
  const [drafts, setDrafts] = useState<CampaignDraft[]>([]);

  useEffect(() => {
    loadDrafts().then(setDrafts).catch(() => setDrafts([]));
  }, []);

  const persistDraft = async (draft: CampaignDraft) => {
    setActiveDraft(draft);
    const updated = await saveDraft(draft);
    setDrafts(updated);
  };

  const handleDeleteDraft = async (id: string) => {
    const updated = await deleteDraft(id);
    setDrafts(updated);
    if (activeDraft?.id === id) {
      setActiveDraft(null);
    }
  };

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" />
      {route === 'home' && (
        <HomeScreen
          drafts={drafts}
          onSelectTemplate={(template) => {
            setSelectedTemplate(template);
            setRoute('create');
          }}
          onOpenDraft={(draft) => {
            setActiveDraft(draft);
            setRoute('editor');
          }}
          onDeleteDraft={handleDeleteDraft}
          onStartBlank={() => {
            setSelectedTemplate(null);
            setRoute('create');
          }}
        />
      )}

      {route === 'create' && (
        <CreateCampaignScreen
          initialTemplate={selectedTemplate}
          onBack={() => setRoute('home')}
          onGenerated={async (draft) => {
            await persistDraft(draft);
            setRoute('editor');
          }}
        />
      )}

      {route === 'editor' && activeDraft && (
        <ScriptEditorScreen
          draft={activeDraft}
          onBack={() => setRoute('create')}
          onSave={persistDraft}
          onPreview={async (draft) => {
            await persistDraft(draft);
            setRoute('preview');
          }}
        />
      )}

      {route === 'preview' && activeDraft && (
        <ReelPreviewScreen
          draft={activeDraft}
          onBack={() => setRoute('editor')}
          onGoHome={() => setRoute('home')}
        />
      )}
    </SafeAreaProvider>
  );
}
