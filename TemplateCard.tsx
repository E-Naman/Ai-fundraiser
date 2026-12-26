import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { FundraiserTemplate } from '../types/campaign';
import { colors, spacing } from '../theme/colors';

interface Props {
  template: FundraiserTemplate;
  onPress: () => void;
}

export const TemplateCard: React.FC<Props> = ({ template, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
    <View style={[styles.swatch, { backgroundColor: template.accentColor }]} />
    <View style={styles.body}>
      <Text style={styles.title}>{template.title}</Text>
      <Text style={styles.subtitle}>{template.subtitle}</Text>
      <Text style={styles.meta}>Tone: {template.defaultTone}</Text>
    </View>
    <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 14,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  swatch: {
    width: 10,
    height: 44,
    borderRadius: 6,
    marginRight: spacing.md,
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 2,
  },
  meta: {
    fontSize: 12,
    color: colors.textMuted,
    marginTop: 4,
    textTransform: 'capitalize',
  },
});
