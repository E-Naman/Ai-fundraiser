import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import {
  CampaignCategory,
  CampaignDraft,
  FundraiserTemplate,
  ReelTone,
} from '../types/campaign';
import { generateFundraiserDraft } from '../services/scriptGenerator';
import { colors, spacing } from '../theme/colors';

interface Props {
  initialTemplate: FundraiserTemplate | null;
  onBack: () => void;
  onGenerated: (draft: CampaignDraft) => void;
}

const CATEGORIES: CampaignCategory[] = ['medical', 'education', 'animals', 'disaster', 'community'];
const TONES: ReelTone[] = ['urgent', 'hopeful', 'warm', 'inspiring'];
const CURRENCIES = ['₹', '$', '€', '£'];

export const CreateCampaignScreen: React.FC<Props> = ({
  initialTemplate,
  onBack,
  onGenerated,
}) => {
  const [title, setTitle] = useState(initialTemplate?.title || '');
  const [category, setCategory] = useState<CampaignCategory>(initialTemplate?.category || 'community');
  const [tone, setTone] = useState<ReelTone>(initialTemplate?.defaultTone || 'hopeful');
  const [currency, setCurrency] = useState('₹');
  const [goalAmount, setGoalAmount] = useState('100000');
  const [raisedAmount, setRaisedAmount] = useState('25000');
  const [language, setLanguage] = useState('English');
  const [summary, setSummary] = useState('');
  const [ctaText, setCtaText] = useState(initialTemplate?.defaultCta || 'Donate & share today');
  const [donationUrl, setDonationUrl] = useState('');
  const [mediaUris, setMediaUris] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const pickMedia = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permission needed', 'Allow photo library access to attach clips to your reel.');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      selectionLimit: 4,
      quality: 0.8,
    });

    if (!result.canceled) {
      setMediaUris(result.assets.map((asset) => asset.uri));
    }
  };

  const handleGenerate = async () => {
    if (!title.trim()) {
      Alert.alert('Campaign title required', 'Enter a short title for your fundraiser reel.');
      return;
    }

    setLoading(true);
    try {
      const draft = await generateFundraiserDraft({
        title: title.trim(),
        category,
        goalAmount: Number(goalAmount.replace(/[^0-9.]/g, '')) || 0,
        raisedAmount: Number(raisedAmount.replace(/[^0-9.]/g, '')) || 0,
        currency,
        tone,
        language: language.trim() || 'English',
        summary: summary.trim(),
        donationUrl: donationUrl.trim(),
        ctaText: ctaText.trim() || 'Donate & share today',
        mediaUris,
      });
      onGenerated(draft);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Campaign Details</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Text style={styles.label}>Campaign Title</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Clean Water for Rural Schools"
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Category</Text>
        <View style={styles.chipRow}>
          {CATEGORIES.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={[styles.chip, category === item && styles.chipActive]}
            >
              <Text style={[styles.chipText, category === item && styles.chipTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Reel Tone</Text>
        <View style={styles.chipRow}>
          {TONES.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setTone(item)}
              style={[styles.chip, tone === item && styles.chipActive]}
            >
              <Text style={[styles.chipText, tone === item && styles.chipTextActive]}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Currency & Amounts</Text>
        <View style={styles.chipRow}>
          {CURRENCIES.map((sym) => (
            <TouchableOpacity
              key={sym}
              onPress={() => setCurrency(sym)}
              style={[styles.chip, currency === sym && styles.chipActive]}
            >
              <Text style={[styles.chipText, currency === sym && styles.chipTextActive]}>
                {sym}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.subLabel}>Goal</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={goalAmount}
              onChangeText={setGoalAmount}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.subLabel}>Raised so far</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={raisedAmount}
              onChangeText={setRaisedAmount}
            />
          </View>
        </View>

        <Text style={styles.label}>Story / Impact Summary</Text>
        <TextInput
          style={[styles.input, styles.multiline]}
          multiline
          numberOfLines={4}
          placeholder="Explain who this helps, why it matters, and what each donation funds."
          value={summary}
          onChangeText={setSummary}
        />

        <Text style={styles.label}>Call to Action</Text>
        <TextInput
          style={styles.input}
          placeholder="Donate & share today"
          value={ctaText}
          onChangeText={setCtaText}
        />

        <Text style={styles.label}>Donation Link (optional)</Text>
        <TextInput
          style={styles.input}
          autoCapitalize="none"
          keyboardType="url"
          placeholder="https://..."
          value={donationUrl}
          onChangeText={setDonationUrl}
        />

        <Text style={styles.label}>Script Language</Text>
        <TextInput
          style={styles.input}
          placeholder="English / Hindi / Hinglish / Spanish"
          value={language}
          onChangeText={setLanguage}
        />

        <TouchableOpacity style={styles.mediaBtn} onPress={pickMedia}>
          <Ionicons name="images-outline" size={20} color={colors.text} />
          <Text style={styles.mediaBtnText}>
            {mediaUris.length > 0
              ? `${mediaUris.length} photo(s) attached`
              : 'Attach up to 4 campaign photos (optional)'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.generateBtn, loading && { opacity: 0.7 }]}
          onPress={handleGenerate}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Ionicons name="sparkles" size={18} color="#FFFFFF" />
              <Text style={styles.generateBtnText}>Generate AI Reel Script</Text>
            </>
          )}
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
  headerTitle: { fontSize: 17, fontWeight: '700', color: colors.text },
  content: { padding: spacing.md, paddingBottom: spacing.xl },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.md,
    marginBottom: 6,
  },
  subLabel: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: colors.text,
  },
  multiline: { minHeight: 96, textAlignVertical: 'top' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  chipText: { fontSize: 13, color: colors.textSecondary, textTransform: 'capitalize' },
  chipTextActive: { color: colors.primaryDark, fontWeight: '700' },
  row: { flexDirection: 'row', gap: 10, marginTop: 8 },
  half: { flex: 1 },
  mediaBtn: {
    marginTop: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: colors.textMuted,
    backgroundColor: colors.surface,
  },
  mediaBtnText: { fontSize: 14, fontWeight: '600', color: colors.text },
  generateBtn: {
    marginTop: spacing.lg,
    backgroundColor: colors.primary,
    borderRadius: 14,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  generateBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
});
