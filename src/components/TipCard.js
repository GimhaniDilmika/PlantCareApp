import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';

export default function TipCard({ tip }) {
  return (
    <LinearGradient
      colors={GRADIENTS.sunrise}
      style={styles.card}
      start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
    >
      <View style={styles.iconBubble}>
        <Text style={styles.emoji}>{tip.emoji}</Text>
      </View>
      <View style={styles.content}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>{tip.title}</Text>
          <Ionicons name="sparkles" size={14} color={COLORS.secondaryLight} />
        </View>
        <Text style={styles.body}>{tip.body}</Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: SIZES.cardRadius, padding: SIZES.md,
    flexDirection: 'row', alignItems: 'flex-start', gap: 12,
    borderWidth: 1, borderColor: '#FED7AA', marginTop: SIZES.sm,
    ...SHADOWS.card,
  },
  iconBubble: {
    width: 48, height: 48, borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center',
  },
  emoji: { fontSize: 28 },
  content: { flex: 1 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  title: { fontSize: SIZES.body, fontWeight: '900', color: COLORS.secondary },
  body: { fontSize: SIZES.small, color: COLORS.textMed, lineHeight: 20, fontWeight: '500' },
});
