import React, { useEffect, useState } from 'react';
import {
  Alert,
  ImageBackground,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';
import { CampaignDraft } from '../types/campaign';
import { ProgressBadge } from '../components/ProgressBadge';
import { requestReelRender } from '../services/videoService';
import { colors, spacing } from '../theme/colors';

interface Props {
  draft: CampaignDraft;
  onBack: () => void;
  onGoHome: () => void;
}

export const ReelPreviewScreen: React.FC<Props> = ({ draft, onBack, onGoHome }) => {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [renderStatus, setRenderStatus] = useState<string | null>(null);

  const scene = draft.scenes[sceneIdx] || draft.scenes[0];

  useEffect(() => {
    if (!playing || !scene) return;
    const timer = setTimeout(() => {
      setSceneIdx((prev) => (prev + 1) % draft.scenes.length);
    }, scene.durationSec * 1000);
    return () => clearTimeout(timer);
  }, [playing, sceneIdx, scene, draft.scenes.length]);

  const buildShareText = () => {
    const lines = [
      draft.hook,
      '',
      ...draft.scenes.map((s) => `[${s.label} · ${s.durationSec}s] ${s.voiceover}`),
      '',
      draft.donationUrl ? `Donate: ${draft.donationUrl}` : draft.ctaText,
      draft.hashtags.join(' '),
    ];
    return lines.join('\n');
  };

  const handleShare = async () => {
    await Share.share({ message: buildShareText() });
  };

  const handleCopyScript = async () => {
    await Clipboard.setStringAsync(buildShareText());
    Alert.alert('Copied', 'Reel script and hashtags copied to clipboard.');
  };

  const handleRender = async () => {
    const job = await requestReelRender(draft);
    setRenderStatus(job.message);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>9:16 Reel Preview</Text>
        <TouchableOpacity onPress={onGoHome} hitSlop={10}>
          <Ionicons name="home-outline" size={22} color={colors.text} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.phoneFrame}>
          <ImageBackground
            source={scene?.mediaUri ? { uri: scene.mediaUri } : undefined}
            style={[styles.stage, { backgroundColor: scene?.accentColor || colors.darkCard }]}
            imageStyle={styles.stageImage}
          >
            <View style={styles.overlay}>
              <View style={styles.progressBars}>
                {draft.scenes.map((item, idx) => (
                  <View
                    key={item.id}
                    style={[
                      styles.barSegment,
                      idx <= sceneIdx ? styles.barActive : styles.barInactive,
                    ]}
                  />
                ))}
              </View>

              <View style={styles.centerBlock}>
                <Text style={styles.sceneTag}>{scene?.label.toUpperCase()}</Text>
                <Text style={styles.caption}>{scene?.caption}</Text>
                <Text style={styles.voPreview}>"{scene?.voiceover}"</Text>
              </View>

              <View style={styles.bottomBlock}>
                <ProgressBadge
                  raised={draft.raisedAmount}
                  goal={draft.goalAmount}
                  currency={draft.currency}
                />
                <View style={styles.ctaPill}>
                  <Text style={styles.ctaText}>{draft.ctaText}</Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setSceneIdx((prev) => (prev - 1 + draft.scenes.length) % draft.scenes.length)}
          >
            <Ionicons name="play-skip-back" size={20} color={colors.text} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.playBtn} onPress={() => setPlaying((p) => !p)}>
            <Ionicons name={playing ? 'pause' : 'play'} size={20} color="#FFFFFF" />
            <Text style={styles.playBtnText}>{playing ? 'Pause' : 'Play'}</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.iconBtn}
            onPress={() => setSceneIdx((prev) => (prev + 1) % draft.scenes.length)}
          >
            <Ionicons name="play-skip-forward" size={20} color={colors.text} />
          </TouchableOpacity>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleCopyScript}>
            <Ionicons name="copy-outline" size={18} color={colors.text} />
            <Text style={styles.secondaryBtnText}>Copy Script</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryBtn} onPress={handleShare}>
            <Ionicons name="share-social-outline" size={18} color={colors.text} />
            <Text style={styles.secondaryBtnText}>Share</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.renderBtn} onPress={handleRender}>
          <Ionicons name="videocam" size={18} color="#FFFFFF" />
          <Text style={styles.renderBtnText}>Queue AI MP4 Render</Text>
        </TouchableOpacity>

        {renderStatus && (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>{renderStatus}</Text>
          </View>
        )}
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
  content: { padding: spacing.md, alignItems: 'center', paddingBottom: spacing.xl },
  phoneFrame: {
    width: '100%',
    maxWidth: 320,
    aspectRatio: 9 / 16,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.darkCard,
  },
  stage: { flex: 1 },
  stageImage: { opacity: 0.72 },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.35)',
    padding: 16,
    justifyContent: 'space-between',
  },
  progressBars: { flexDirection: 'row', gap: 6 },
  barSegment: { flex: 1, height: 4, borderRadius: 2 },
  barActive: { backgroundColor: '#FFFFFF' },
  barInactive: { backgroundColor: 'rgba(255,255,255,0.35)' },
  centerBlock: { alignItems: 'center', paddingHorizontal: 8 },
  sceneTag: {
    color: '#FDA4AF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.2,
    marginBottom: 8,
  },
  caption: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    lineHeight: 28,
  },
  voPreview: {
    color: '#E5E7EB',
    fontSize: 13,
    textAlign: 'center',
    marginTop: 12,
    lineHeight: 19,
  },
  bottomBlock: { gap: 10 },
  ctaPill: {
    backgroundColor: colors.primary,
    borderRadius: 999,
    paddingVertical: 10,
    alignItems: 'center',
  },
  ctaText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  controls: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: spacing.md },
  iconBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  playBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: colors.darkCard,
    paddingHorizontal: 22,
    paddingVertical: 11,
    borderRadius: 999,
  },
  playBtnText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  actions: { flexDirection: 'row', gap: 10, width: '100%', maxWidth: 320, marginTop: spacing.md },
  secondaryBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingVertical: 12,
  },
  secondaryBtnText: { fontSize: 14, fontWeight: '700', color: colors.text },
  renderBtn: {
    width: '100%',
    maxWidth: 320,
    marginTop: 10,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  renderBtnText: { color: '#FFFFFF', fontSize: 15, fontWeight: '700' },
  statusBox: {
    width: '100%',
    maxWidth: 320,
    marginTop: 10,
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statusText: { fontSize: 13, color: colors.textSecondary, textAlign: 'center' },
});
