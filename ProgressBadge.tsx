import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

interface Props {
  raised: number;
  goal: number;
  currency: string;
}

export const ProgressBadge: React.FC<Props> = ({ raised, goal, currency }) => {
  const safeGoal = Math.max(goal, 1);
  const pct = Math.min(100, Math.round((raised / safeGoal) * 100));

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.label}>
          {currency}
          {raised.toLocaleString()} raised
        </Text>
        <Text style={styles.pct}>{pct}%</Text>
      </View>
      <View style={styles.track}>
        <View style={[styles.fill, { width: `${pct}%` }]} />
      </View>
      <Text style={styles.goalText}>
        Goal: {currency}
        {goal.toLocaleString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(15, 23, 42, 0.72)',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  label: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  pct: {
    color: '#FDA4AF',
    fontSize: 13,
    fontWeight: '700',
  },
  track: {
    height: 7,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: colors.primary,
  },
  goalText: {
    color: '#E5E7EB',
    fontSize: 11,
    marginTop: 5,
  },
});
