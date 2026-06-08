import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';
import { PLANTS } from '../data/plants';
import HydrationBar from '../components/HydrationBar';

const { width } = Dimensions.get('window');

export default function PlantDetailScreen({ route, navigation }) {
  const { plantId } = route.params;
  const plant = PLANTS.find(p => p.id === plantId);
  const [activeTab, setActiveTab] = useState('care');
  const [hydration, setHydration] = useState(plant?.hydration || 0);
  const [recentMessage, setRecentMessage] = useState('');

  if (!plant) return null;

  const isUrgent = hydration < 25;
  const healthLabel = isUrgent ? 'Needs water' : plant.health === 'healthy' ? 'Healthy' : 'Needs care';

  const statCards = [
    { icon: 'water', label: 'Water', value: `Every ${plant.waterFrequencyDays} days`, color: COLORS.accentBlue, bg: '#E0F2FE' },
    { icon: 'sunny', label: 'Sunlight', value: plant.sunlight, color: COLORS.secondaryLight, bg: '#FEF9C3' },
    { icon: 'flask', label: 'Fertilize', value: `Every ${plant.fertilizeFrequencyDays} days`, color: COLORS.accentOrange, bg: '#FFEDD5' },
    { icon: 'resize', label: 'Size', value: plant.size, color: COLORS.primary, bg: COLORS.primaryPale },
  ];

  const markWatered = () => {
    setHydration(100);
    setRecentMessage(`${plant.nickname} marked as watered. Hydration updated to 100%.`);
  };

  const markFertilized = () => {
    setRecentMessage(`${plant.nickname} marked as fertilized for today.`);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <LinearGradient
          colors={[plant.bgColor, COLORS.background]}
          style={styles.hero}
        >
          <View style={styles.heroTopRow}>
            <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.85}>
              <Ionicons name="arrow-back" size={22} color={COLORS.textDark} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.favoriteBtn} activeOpacity={0.85}>
              <Ionicons name="heart" size={19} color={COLORS.accentRed} />
            </TouchableOpacity>
          </View>

          <View style={styles.heroContent}>
            <View style={styles.heroEmojiWrap}>
              <Text style={styles.heroEmoji}>{plant.emoji}</Text>
            </View>
            <View style={[styles.healthPill, isUrgent ? styles.healthPillUrgent : styles.healthPillHealthy]}>
              <View style={[styles.healthDot, { backgroundColor: isUrgent ? COLORS.accentRed : COLORS.healthy }]} />
              <Text style={[styles.healthText, isUrgent && styles.healthTextUrgent]}>{healthLabel}</Text>
            </View>
            <Text style={styles.heroNickname}>{plant.nickname}</Text>
            <Text style={styles.heroSpecies}>{plant.species}</Text>

            <View style={styles.heroMeta}>
              <View style={styles.metaPill}>
                <Ionicons name="location" size={12} color={COLORS.textLight} />
                <Text style={styles.metaText}>{plant.location}</Text>
              </View>
              <View style={styles.metaPill}>
                <Ionicons name="barbell" size={12} color={COLORS.textLight} />
                <Text style={styles.metaText}>{plant.difficulty}</Text>
              </View>
            </View>
          </View>
        </LinearGradient>

        <View style={styles.body}>
          <View style={styles.hydrationCard}>
            <View style={styles.hydrationHeader}>
              <Text style={styles.hydrationTitle}>💧 Hydration Level</Text>
              <Text style={[styles.hydrationValue, isUrgent && styles.urgent]}>
                {hydration}%
              </Text>
            </View>
            <HydrationBar percent={hydration} color={plant.color} height={10} />
            <View style={styles.hydrationFooter}>
              <Text style={styles.hydrationSub}>Last watered {hydration === 100 ? 'just now' : plant.lastWatered}</Text>
              <Text style={[styles.nextWater, isUrgent && styles.urgent]}>
                Next: {hydration === 100 ? `In ${plant.waterFrequencyDays} days` : plant.nextWater}
              </Text>
            </View>
          </View>

          {recentMessage ? (
            <LinearGradient colors={GRADIENTS.mint} style={styles.messageCard}>
              <Ionicons name="checkmark-circle" size={18} color={COLORS.healthy} />
              <Text style={styles.messageText}>{recentMessage}</Text>
            </LinearGradient>
          ) : null}

          <View style={styles.insightCard}>
            <View style={styles.insightIcon}>
              <Ionicons name="analytics" size={20} color={COLORS.primary} />
            </View>
            <View style={styles.insightContent}>
              <Text style={styles.insightTitle}>Care Insight</Text>
              <Text style={styles.insightText}>
                {isUrgent
                  ? 'Hydration is low. Water the plant and check if the top soil feels dry.'
                  : 'This plant is currently stable. Keep the same watering and light routine.'}
              </Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            {statCards.map((stat, i) => (
              <View key={i} style={[styles.statCard, { backgroundColor: stat.bg }]}> 
                <View style={[styles.statIcon, { backgroundColor: `${stat.color}22` }]}> 
                  <Ionicons name={stat.icon} size={18} color={stat.color} />
                </View>
                <Text style={styles.statLabel}>{stat.label}</Text>
                <Text style={styles.statValue}>{stat.value}</Text>
              </View>
            ))}
          </View>

          <View style={styles.tabRow}>
            {['care', 'history', 'notes'].map(tab => (
              <TouchableOpacity
                key={tab}
                style={[styles.tab, activeTab === tab && styles.tabActive]}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.85}
              >
                <Text style={[styles.tabText, activeTab === tab && styles.tabTextActive]}>
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {activeTab === 'care' && (
            <View style={styles.tabContent}>
              <CareSchedule plant={plant} />
            </View>
          )}

          {activeTab === 'history' && (
            <View style={styles.tabContent}>
              {plant.careHistory.map((entry, i) => (
                <View key={`${entry.date}-${entry.action}`} style={styles.historyItem}>
                  <View style={styles.historyDot} />
                  {i < plant.careHistory.length - 1 && <View style={styles.historyLine} />}
                  <View style={styles.historyContent}>
                    <Text style={styles.historyAction}>{entry.action}</Text>
                    <Text style={styles.historyDate}>{entry.date}</Text>
                    {entry.note ? <Text style={styles.historyNote}>{entry.note}</Text> : null}
                  </View>
                </View>
              ))}
            </View>
          )}

          {activeTab === 'notes' && (
            <View style={styles.tabContent}>
              <View style={styles.notesCard}>
                <Text style={styles.notesIcon}>📝</Text>
                <Text style={styles.notesText}>{plant.notes}</Text>
              </View>
            </View>
          )}

          <View style={styles.actions}>
            <TouchableOpacity style={styles.actionBtn} onPress={markWatered} activeOpacity={0.86}>
              <Ionicons name="water" size={22} color={COLORS.white} />
              <Text style={styles.actionText}>Watered</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.actionBtn, styles.actionBtnSecondary]} onPress={markFertilized} activeOpacity={0.86}>
              <Ionicons name="flask" size={22} color={COLORS.primary} />
              <Text style={[styles.actionText, styles.actionTextSecondary]}>Fertilized</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function CareSchedule({ plant }) {
  const items = [
    {
      icon: 'water', color: COLORS.accentBlue, label: 'Watering',
      schedule: `Every ${plant.waterFrequencyDays} days`,
      next: plant.nextWater, last: plant.lastWatered,
    },
    {
      icon: 'sunny', color: COLORS.secondaryLight, label: 'Sunlight',
      schedule: plant.sunlight, next: 'Daily', last: 'Today',
    },
    {
      icon: 'flask', color: COLORS.accentOrange, label: 'Fertilizing',
      schedule: `Every ${plant.fertilizeFrequencyDays} days`,
      next: plant.nextFertilize, last: plant.lastFertilized,
    },
  ];
  return (
    <View style={csStyles.list}>
      {items.map((item, i) => (
        <View key={i} style={csStyles.item}>
          <View style={[csStyles.iconWrap, { backgroundColor: `${item.color}22` }]}> 
            <Ionicons name={item.icon} size={20} color={item.color} />
          </View>
          <View style={csStyles.info}>
            <Text style={csStyles.label}>{item.label}</Text>
            <Text style={csStyles.schedule}>{item.schedule}</Text>
          </View>
          <View style={csStyles.timing}>
            <Text style={csStyles.next}>Next: {item.next}</Text>
            <Text style={csStyles.last}>Last: {item.last}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const csStyles = StyleSheet.create({
  list: { gap: 12 },
  item: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 14, ...SHADOWS.card,
  },
  iconWrap: { width: 44, height: 44, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  info: { flex: 1 },
  label: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  schedule: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: 2, fontWeight: '600' },
  timing: { alignItems: 'flex-end' },
  next: { fontSize: SIZES.small, fontWeight: '800', color: COLORS.primary },
  last: { fontSize: 11, color: COLORS.textLight, marginTop: 2, fontWeight: '600' },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },

  hero: { paddingTop: 8, paddingBottom: 34, paddingHorizontal: SIZES.md },
  heroTopRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: SIZES.md },
  backBtn: {
    width: 40, height: 40, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.78)',
    alignItems: 'center', justifyContent: 'center',
  },
  favoriteBtn: {
    width: 40, height: 40, borderRadius: 14, backgroundColor: 'rgba(255,255,255,0.78)',
    alignItems: 'center', justifyContent: 'center',
  },
  heroContent: { alignItems: 'center' },
  heroEmojiWrap: {
    width: 112, height: 112, borderRadius: 38,
    backgroundColor: 'rgba(255,255,255,0.7)', alignItems: 'center', justifyContent: 'center', marginBottom: 10,
  },
  heroEmoji: { fontSize: 76 },
  healthPill: { flexDirection: 'row', alignItems: 'center', gap: 6, borderRadius: 100, paddingHorizontal: 10, paddingVertical: 5, marginBottom: 8 },
  healthPillHealthy: { backgroundColor: 'rgba(34,197,94,0.12)' },
  healthPillUrgent: { backgroundColor: '#FEE2E2' },
  healthDot: { width: 8, height: 8, borderRadius: 4 },
  healthText: { fontSize: SIZES.caption, color: COLORS.healthy, fontWeight: '900' },
  healthTextUrgent: { color: COLORS.accentRed },
  heroNickname: { fontSize: SIZES.title, fontWeight: '900', color: COLORS.textDark, letterSpacing: -0.5 },
  heroSpecies: { fontSize: SIZES.small, color: COLORS.textLight, fontStyle: 'italic', marginTop: 4, marginBottom: 12, fontWeight: '600' },
  heroMeta: { flexDirection: 'row', gap: 10 },
  metaPill: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    backgroundColor: 'rgba(255,255,255,0.76)', borderRadius: 100, paddingHorizontal: 10, paddingVertical: 5,
  },
  metaText: { fontSize: SIZES.caption, color: COLORS.textMed, fontWeight: '800' },

  body: { paddingHorizontal: SIZES.md, paddingBottom: 40, marginTop: -16 },

  hydrationCard: {
    backgroundColor: COLORS.surface, borderRadius: SIZES.cardRadius,
    padding: SIZES.md, marginBottom: SIZES.md, ...SHADOWS.soft,
  },
  hydrationHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  hydrationTitle: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  hydrationValue: { fontSize: SIZES.body, fontWeight: '900', color: COLORS.primary },
  hydrationFooter: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  hydrationSub: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '600' },
  nextWater: { fontSize: SIZES.caption, fontWeight: '800', color: COLORS.primary },
  urgent: { color: COLORS.accentRed },

  messageCard: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    borderRadius: 16, padding: 12, marginBottom: SIZES.md,
    borderWidth: 1, borderColor: COLORS.border,
  },
  messageText: { flex: 1, fontSize: SIZES.small, color: COLORS.textMed, fontWeight: '700', lineHeight: 19 },

  insightCard: {
    flexDirection: 'row', gap: 12, backgroundColor: COLORS.surface,
    borderRadius: SIZES.cardRadius, padding: SIZES.md, marginBottom: SIZES.md,
    borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.card,
  },
  insightIcon: { width: 42, height: 42, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primaryPale },
  insightContent: { flex: 1 },
  insightTitle: { fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '900' },
  insightText: { fontSize: SIZES.small, color: COLORS.textMed, lineHeight: 20, marginTop: 3, fontWeight: '500' },

  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: SIZES.md },
  statCard: {
    width: (width - 32 - 10) / 2, borderRadius: 18, padding: 14,
  },
  statIcon: { width: 36, height: 36, borderRadius: 12, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  statLabel: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '800', marginBottom: 4 },
  statValue: { fontSize: SIZES.small, fontWeight: '800', color: COLORS.textDark },

  tabRow: {
    flexDirection: 'row', backgroundColor: COLORS.surfaceAlt,
    borderRadius: 16, padding: 4, marginBottom: SIZES.md,
  },
  tab: { flex: 1, paddingVertical: 9, alignItems: 'center', borderRadius: 12 },
  tabActive: { backgroundColor: COLORS.surface, ...SHADOWS.card },
  tabText: { fontSize: SIZES.small, color: COLORS.textLight, fontWeight: '800' },
  tabTextActive: { color: COLORS.primary },

  tabContent: { marginBottom: SIZES.lg },

  historyItem: { flexDirection: 'row', gap: 12, paddingBottom: 16, position: 'relative' },
  historyDot: { width: 12, height: 12, borderRadius: 6, backgroundColor: COLORS.primary, marginTop: 4, zIndex: 1 },
  historyLine: {
    position: 'absolute', left: 5, top: 16, width: 2,
    bottom: 0, backgroundColor: COLORS.border, zIndex: 0,
  },
  historyContent: { flex: 1 },
  historyAction: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  historyDate: { fontSize: SIZES.caption, color: COLORS.textLight, marginTop: 2, fontWeight: '600' },
  historyNote: { fontSize: SIZES.caption, color: COLORS.textMed, marginTop: 4, fontStyle: 'italic' },

  notesCard: {
    backgroundColor: '#FFF7ED', borderRadius: 18, padding: SIZES.md,
    borderWidth: 1, borderColor: '#FED7AA', flexDirection: 'row', gap: 10,
  },
  notesIcon: { fontSize: 24 },
  notesText: { flex: 1, fontSize: SIZES.body, color: COLORS.textMed, lineHeight: 24, fontStyle: 'italic', fontWeight: '500' },

  actions: { flexDirection: 'row', gap: 12 },
  actionBtn: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
    gap: 8, backgroundColor: COLORS.primary, borderRadius: 18, paddingVertical: 16,
    ...SHADOWS.soft,
  },
  actionBtnSecondary: { backgroundColor: COLORS.surface, borderWidth: 2, borderColor: COLORS.primary },
  actionText: { fontSize: SIZES.body, fontWeight: '900', color: COLORS.white },
  actionTextSecondary: { color: COLORS.primary },
});
