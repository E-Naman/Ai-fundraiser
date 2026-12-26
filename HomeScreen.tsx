import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { FUNDRAISER_TEMPLATES } from '../data/templates';
import { CampaignDraft, FundraiserTemplate } from '../types/campaign';
import { TemplateCard } from '../components/TemplateCard';
import { colors, spacing } from '../theme/colors';

interface Props {
  drafts: CampaignDraft[];
  onSelectTemplate: (template: FundraiserTemplate) => void;
  onOpenDraft: (draft: CampaignDraft) => void;
  onDeleteDraft: (id: string) => void;
  onStartBlank: () => void;
}

export const HomeScreen: React.FC<Props> = ({
  drafts,
  onSelectTemplate,
  onOpenDraft,
  onDeleteDraft,
  onStartBlank,
}) => (
  <SafeAreaView style={styles.safe}>
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Text style={styles.eyebrow}>9:16 REEL STUDIO</Text>
        <Text style={styles.title}>AI Fundraiser Reels</Text>
        <Text style={styles.subtitle}>
          Turn any cause into a ready-to-share vertical reel script, storyboard, and caption pack.
        </Text>
        <TouchableOpacity style={styles.primaryBtn} onPress={onStartBlank}>
          <Ionicons name="sparkles" size={18} color="#FFFFFF" />
          <Text style={styles.primaryBtnText}>New Fundraiser Reel</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Templates</Text>
      {FUNDRAISER_TEMPLATES.map((template) => (
        <TemplateCard
          key={template.id}
          template={template}
          onPress={() => onSelectTemplate(template)}
        />
      ))}

      {drafts.length > 0 && (
        <>
          <Text style={styles.sectionTitle}>Saved Drafts</Text>
          {drafts.map((draft) => {
            const totalSec = draft.scenes.reduce((sum, s) => sum + s.durationSec, 0);
            return (
              <View key={draft.id} style={styles.draftCard}>
                <TouchableOpacity style={styles.draftBody} onPress={() => onOpenDraft(draft)}>
                  <Text style={styles.draftTitle}>{draft.title}</Text>
                  <Text style={styles.draftMeta}>
                    {draft.scenes.length} scenes · {totalSec}s · {draft.tone}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => onDeleteDraft(draft.id)} hitSlop={8}>
                  <Ionicons name="trash-outline" size={20} color={colors.textMuted} />
                </TouchableOpacity>
              </View>
            );
          })}
        </>
      )}
    </ScrollView>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    paddingBottom: spacing.xl,
  },
  hero: {
    backgroundColor: colors.darkCard,
    borderRadius: 20,
    padding: spacing.lg,
    marginBottom: spacing.lg,
  },
  eyebrow: {
    color: '#FDA4AF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 1,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 6,
  },
  subtitle: {
    color: '#CBD5E1',
    fontSize: 14,
    lineHeight: 20,
    marginTop: 8,
  },
  primaryBtn: {
    marginTop: spacing.md,
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
  },
  draftCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  draftBody: {
    flex: 1,
  },
  draftTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.text,
  },
  draftMeta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 3,
  },
});
