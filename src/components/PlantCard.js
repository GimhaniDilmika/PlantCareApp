import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS } from '../utils/theme';
import HydrationBar from './HydrationBar';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 32 - 14) / 2;

export default function PlantCard({ plant, onPress }) {
  const isUrgent = plant.hydration < 25;
  const isLow = plant.hydration >= 25 && plant.hydration < 50;

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: plant.bgColor }, isUrgent && styles.cardUrgent]}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.topRow}>
        <View style={styles.emojiBubble}>
          <Text style={styles.emoji}>{plant.emoji}</Text>
        </View>
        <View style={[styles.statusBadge, isUrgent ? styles.statusUrgent : styles.statusHealthy]}>
          <Text style={[styles.statusText, isUrgent && styles.statusTextUrgent]}>
            {isUrgent ? 'Water' : 'Healthy'}
          </Text>
        </View>
      </View>

      <Text style={styles.nickname} numberOfLines={1}>{plant.nickname}</Text>
      <Text style={styles.name} numberOfLines={1}>{plant.name}</Text>

      <View style={styles.locationRow}>
        <Ionicons name="location" size={11} color={COLORS.textLight} />
        <Text style={styles.location}>{plant.location}</Text>
      </View>

      <View style={styles.metaRow}>
        <View style={styles.metaPill}>
          <Ionicons name="barbell" size={11} color={COLORS.textMed} />
          <Text style={styles.metaText}>{plant.difficulty}</Text>
        </View>
        <View style={styles.metaPill}>
          <Ionicons name="resize" size={11} color={COLORS.textMed} />
          <Text style={styles.metaText}>{plant.size}</Text>
        </View>
      </View>

      <View style={styles.hydrationSection}>
        <View style={styles.hydrationLabel}>
          <Text style={styles.hydrationText}>Hydration</Text>
          <Text style={[styles.hydrationPct, isUrgent && styles.hydrationUrgent, isLow && styles.hydrationWarning]}>
            {plant.hydration}%
          </Text>
        </View>
        <HydrationBar percent={plant.hydration} color={plant.color} height={7} />
      </View>

      <View style={styles.footer}>
        <View style={[styles.waterBadge, isUrgent && styles.waterBadgeUrgent]}>
          <Ionicons name="water" size={12} color={isUrgent ? COLORS.white : COLORS.accentBlue} />
          <Text style={[styles.waterText, isUrgent && styles.waterTextUrgent]}>
            {plant.nextWater}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    width: CARD_WIDTH, borderRadius: SIZES.cardRadius, padding: 14,
    ...SHADOWS.card, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(255,255,255,0.7)',
  },
  cardUrgent: { borderColor: '#FCA5A5', borderWidth: 1.5 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  emojiBubble: {
    width: 48, height: 48, borderRadius: 18, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  emoji: { fontSize: 32 },
  statusBadge: { borderRadius: 100, paddingHorizontal: 8, paddingVertical: 4 },
  statusHealthy: { backgroundColor: 'rgba(34,197,94,0.12)' },
  statusUrgent: { backgroundColor: COLORS.accentRed },
  statusText: { fontSize: 10, color: COLORS.healthy, fontWeight: '900' },
  statusTextUrgent: { color: COLORS.white },

  nickname: { fontSize: SIZES.subheading, fontWeight: '900', color: COLORS.textDark, letterSpacing: -0.3 },
  name: { fontSize: SIZES.caption, color: COLORS.textMed, fontWeight: '600', marginBottom: 8 },

  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginBottom: 8 },
  location: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '700' },
  metaRow: { flexDirection: 'row', gap: 6, marginBottom: 12, flexWrap: 'wrap' },
  metaPill: {
    flexDirection: 'row', alignItems: 'center', gap: 3,
    backgroundColor: 'rgba(255,255,255,0.58)', borderRadius: 100,
    paddingHorizontal: 7, paddingVertical: 4,
  },
  metaText: { fontSize: 10, color: COLORS.textMed, fontWeight: '800' },

  hydrationSection: { marginBottom: 10 },
  hydrationLabel: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 },
  hydrationText: { fontSize: 11, color: COLORS.textLight, fontWeight: '700' },
  hydrationPct: { fontSize: 11, color: COLORS.textMed, fontWeight: '900' },
  hydrationUrgent: { color: COLORS.accentRed },
  hydrationWarning: { color: COLORS.warning },

  footer: { marginTop: 2 },
  waterBadge: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.68)', borderRadius: 100,
    paddingHorizontal: 9, paddingVertical: 5, alignSelf: 'flex-start',
  },
  waterBadgeUrgent: { backgroundColor: COLORS.accentRed },
  waterText: { fontSize: 11, color: COLORS.textMed, fontWeight: '800' },
  waterTextUrgent: { color: COLORS.white },
});
