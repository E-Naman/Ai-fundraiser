import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ReelScene } from '../types/campaign';
import { colors, spacing } from '../theme/colors';

interface Props {
  scenes: ReelScene[];
  activeIndex: number;
  onSelect: (index: number) => void;
}

export const StoryboardTimeline: React.FC<Props> = ({ scenes, activeIndex, onSelect }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.row}>
    {scenes.map((scene, index) => {
      const selected = index === activeIndex;
      return (
        <TouchableOpacity
          key={scene.id}
          onPress={() => onSelect(index)}
          style={[styles.chip, selected && styles.chipSelected]}
        >
          <View style={[styles.dot, { backgroundColor: scene.accentColor }]} />
          <Text style={[styles.label, selected && styles.labelSelected]}>
            {index + 1}. {scene.label}
          </Text>
          <Text style={styles.duration}>{scene.durationSec}s</Text>
        </TouchableOpacity>
      );
    })}
  </ScrollView>
);

const styles = StyleSheet.create({
  row: {
    marginVertical: spacing.sm,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },
  chipSelected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.textSecondary,
  },
  labelSelected: {
    color: colors.primaryDark,
  },
  duration: {
    fontSize: 12,
    color: colors.textMuted,
    marginLeft: 6,
  },
});
