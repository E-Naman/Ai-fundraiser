import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CampaignDraft, ReelScene } from '../types/campaign';
import { StoryboardTimeline } from '../components/StoryboardTimeline';
import { colors, spacing } from '../theme/colors';

interface Props {
  draft: CampaignDraft;
  onBack: () => void;
  onSave: (draft: CampaignDraft) => Promise<void>;
  onPreview: (draft: CampaignDraft) => Promise<void>;
}

export const ScriptEditorScreen: React.FC<Props> = ({ draft, onBack, onSave, onPreview }) => {
  const [localDraft, setLocalDraft] = useState<CampaignDraft>(draft);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeScene: ReelScene = localDraft.scenes[activeIndex];
  const totalSec = localDraft.scenes.reduce((sum, s) => sum + s.durationSec, 0);

  const updateScene = (patch: Partial<ReelScene>) => {
    const scenes = localDraft.scenes.map((scene, idx) =>
      idx === activeIndex ? { ...scene, ...patch } : scene
    );
    setLocalDraft({ ...localDraft, scenes });
  };

  const handleSave = async () => {
    await onSave(localDraft);
    Alert.alert('Draft saved', 'Your fundraiser reel script is saved on this device.');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Script & Storyboard ({totalSec}s)</Text>
        <TouchableOpacity onPress={handleSave} hitSlop={10}>
          <Ionicons name="bookmark-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Opening Hook</Text>
        <TextInput
          style={styles.input}
          value={localDraft.hook}
          onChangeText={(hook) => setLocalDraft({ ...localDraft, hook })}
        />

        <Text style={styles.label}>Scenes</Text>
        <StoryboardTimeline
          scenes={localDraft.scenes}
          activeIndex={activeIndex}
          onSelect={setActiveIndex}
        />

        {activeScene && (
          <View style={styles.card}>
            <View style={styles.sceneHeader}>
              <Text style={styles.sceneTitle}>
                Scene {activeScene.order}: {activeScene.label}
              </Text>
              <View style={styles.durControls}>
                <TouchableOpacity
                  style={styles.durBtn}
                  onPress={() => updateScene({ durationSec: Math.max(2, activeScene.durationSec - 1) })}
                >
                  <Text style={styles.durBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.durVal}>{activeScene.durationSec}s</Text>
                <TouchableOpacity
                  style={styles.durBtn}
                  onPress={() => updateScene({ durationSec: Math.min(15, activeScene.durationSec + 1) })}
                >
                  <Text style={styles.durBtnText}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            <Text style={styles.subLabel}>On-Screen Caption</Text>
            <TextInput
              style={styles.input}
              value={activeScene.caption}
              onChangeText={(caption) => updateScene({ caption })}
            />

            <Text style={styles.subLabel}>Voiceover Narration</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              multiline
              value={activeScene.voiceover}
              onChangeText={(voiceover) => updateScene({ voiceover })}
            />

            <Text style={styles.subLabel}>AI Visual Prompt</Text>
            <TextInput
              style={[styles.input, styles.multiline]}
              multiline
              value={activeScene.visualPrompt}
              onChangeText={(visualPrompt) => updateScene({ visualPrompt })}
            />
          </View>
        )}

        <Text style={styles.label}>Hashtags</Text>
        <TextInput
          style={styles.input}
          value={localDraft.hashtags.join(' ')}
          onChangeText={(text) =>
            setLocalDraft({
              ...localDraft,
              hashtags: text
                .split(/\s+/)
                .map((tag) => tag.trim())
                .filter(Boolean),
            })
          }
        />

        <TouchableOpacity style={styles.previewBtn} onPress={() => onPreview(localDraft)}>
          <Ionicons name="play-circle" size={20} color="#FFFFFF" />
          <Text style={styles.previewBtnText}>Preview 9:16 Reel</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerTitle: { fontSize: 16, fontWeight: '700', color: colors.text },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  label: { fontSize: 14, fontWeight: '700', color: colors.text, marginTop: spacing.sm, marginBottom: 6 },
  subLabel: { fontSize: 12, fontWeight: '600', color: colors.textSecondary, marginTop: 10, marginBottom: 4 },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  sceneHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sceneTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
  durControls: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  durBtn: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: colors.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durBtnText: { fontSize: 16, fontWeight: '700', color: colors.text },
  durVal: { fontSize: 13, fontWeight: '700', color: colors.text, minWidth: 26, textAlign: 'center' },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: colors.text,
  },
  multiline: { minHeight: 74, textAlignVertical: 'top' },
  previewBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  previewBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
