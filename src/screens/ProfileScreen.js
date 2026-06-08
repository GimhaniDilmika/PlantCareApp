import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';
import { PLANTS, REMINDERS } from '../data/plants';

const SETTINGS = [
  { icon: 'notifications-outline', label: 'Notification Settings', color: COLORS.accentBlue, type: 'switch' },
  { icon: 'moon-outline', label: 'Dark Mode', color: COLORS.textDark, type: 'switch' },
  { icon: 'language-outline', label: 'Language', color: COLORS.primary, value: 'English' },
  { icon: 'cloud-upload-outline', label: 'Backup & Sync', color: COLORS.accentOrange, value: 'Off' },
  { icon: 'help-circle-outline', label: 'Help & FAQ', color: COLORS.primaryLight },
  { icon: 'information-circle-outline', label: 'About', color: COLORS.textLight, value: 'v1.0' },
];

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const healthyCount = PLANTS.filter(p => p.health === 'healthy').length;
  const todayTasks = REMINDERS.filter(r => r.day === 'Today').length;
  const avgHydration = Math.round(PLANTS.reduce((sum, plant) => sum + plant.hydration, 0) / PLANTS.length);

  const stats = [
    { label: 'Plants', value: PLANTS.length, icon: '🌿' },
    { label: 'Healthy', value: healthyCount, icon: '💚' },
    { label: 'Tasks Today', value: todayTasks, icon: '✅' },
    { label: 'Avg Water', value: `${avgHydration}%`, icon: '💧' },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <LinearGradient
          colors={GRADIENTS.profile}
          style={styles.hero}
        >
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🌿</Text>
          </View>
          <Text style={styles.name}>Plant Parent</Text>
          <Text style={styles.joined}>Growing since 2022 · Colombo, LK</Text>
          <View style={styles.heroBadge}>
            <Ionicons name="trophy" size={14} color={COLORS.secondaryLight} />
            <Text style={styles.heroBadgeText}>Green Thumb Level 4</Text>
          </View>
        </LinearGradient>

        <View style={styles.statsRow}>
          {stats.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Text style={styles.statEmoji}>{s.icon}</Text>
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.achievementCard}>
          <View style={styles.achievementHeader}>
            <View>
              <Text style={styles.achievementTitle}>🏆 Green Thumb!</Text>
              <Text style={styles.achievementDesc}>Keep your daily care tasks completed to unlock the next achievement.</Text>
            </View>
            <Text style={styles.achievementPercent}>76%</Text>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: '76%' }]} />
          </View>
          <Text style={styles.progressSub}>Monthly care goal</Text>
        </View>

        <View style={styles.quickActions}>
          <QuickAction icon="download-outline" label="Export" />
          <QuickAction icon="share-social-outline" label="Share" />
          <QuickAction icon="camera-outline" label="Photos" />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings</Text>
          <View style={styles.settingsList}>
            {SETTINGS.map((s, i) => (
              <TouchableOpacity key={i} style={[styles.settingItem, i === SETTINGS.length - 1 && { borderBottomWidth: 0 }]} activeOpacity={0.85}>
                <View style={[styles.settingIcon, { backgroundColor: `${s.color}18` }]}> 
                  <Ionicons name={s.icon} size={20} color={s.color} />
                </View>
                <Text style={styles.settingLabel}>{s.label}</Text>
                {s.type === 'switch' ? (
                  <Switch
                    value={s.label.includes('Dark') ? darkMode : notifications}
                    onValueChange={s.label.includes('Dark') ? setDarkMode : setNotifications}
                    trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
                    thumbColor={COLORS.white}
                    style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
                  />
                ) : (
                  <View style={styles.settingRight}>
                    {s.value ? <Text style={styles.settingValue}>{s.value}</Text> : null}
                    <Ionicons name="chevron-forward" size={16} color={COLORS.textLight} />
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function QuickAction({ icon, label }) {
  return (
    <TouchableOpacity style={styles.quickAction} activeOpacity={0.85}>
      <Ionicons name={icon} size={18} color={COLORS.primary} />
      <Text style={styles.quickActionText}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingHorizontal: SIZES.md },

  hero: {
    alignItems: 'center', paddingTop: SIZES.xl, paddingBottom: SIZES.xl,
    borderRadius: SIZES.cardRadius, marginTop: SIZES.md,
    borderWidth: 1, borderColor: COLORS.border,
  },
  avatar: {
    width: 92, height: 92, borderRadius: 32, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', marginBottom: SIZES.md, ...SHADOWS.soft,
  },
  avatarText: { fontSize: 46 },
  name: { fontSize: SIZES.heading, fontWeight: '900', color: COLORS.textDark },
  joined: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: 4, fontWeight: '600' },
  heroBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, backgroundColor: COLORS.surface, paddingHorizontal: 12, paddingVertical: 7, borderRadius: 100, marginTop: 12, ...SHADOWS.card },
  heroBadgeText: { fontSize: SIZES.caption, color: COLORS.textMed, fontWeight: '900' },

  statsRow: { flexDirection: 'row', gap: 10, marginTop: SIZES.md },
  statCard: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 18, padding: 12,
    alignItems: 'center', ...SHADOWS.card,
  },
  statEmoji: { fontSize: 20, marginBottom: 4 },
  statValue: { fontSize: SIZES.subheading, fontWeight: '900', color: COLORS.textDark },
  statLabel: { fontSize: 10, color: COLORS.textLight, fontWeight: '700', textAlign: 'center', marginTop: 2 },

  achievementCard: {
    backgroundColor: '#FFF7ED', borderRadius: SIZES.cardRadius, padding: SIZES.md,
    marginTop: SIZES.md, borderWidth: 1, borderColor: '#FED7AA',
  },
  achievementHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 12, marginBottom: 12 },
  achievementTitle: { fontSize: SIZES.body, fontWeight: '900', color: COLORS.textDark, marginBottom: 4 },
  achievementDesc: { fontSize: SIZES.small, color: COLORS.textMed, lineHeight: 20, maxWidth: 250, fontWeight: '500' },
  achievementPercent: { fontSize: SIZES.heading, fontWeight: '900', color: COLORS.secondary },
  progressTrack: { height: 9, backgroundColor: '#FED7AA', borderRadius: 100, overflow: 'hidden' },
  progressFill: { height: 9, backgroundColor: COLORS.secondaryLight, borderRadius: 100 },
  progressSub: { fontSize: SIZES.caption, color: COLORS.textLight, marginTop: 6, fontWeight: '700' },

  quickActions: { flexDirection: 'row', gap: 10, marginTop: SIZES.md },
  quickAction: {
    flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6,
    backgroundColor: COLORS.surface, borderRadius: 16, paddingVertical: 12,
    borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.card,
  },
  quickActionText: { fontSize: SIZES.small, color: COLORS.primary, fontWeight: '900' },

  section: { marginTop: SIZES.lg },
  sectionTitle: { fontSize: SIZES.subheading, fontWeight: '900', color: COLORS.textDark, marginBottom: SIZES.sm },
  settingsList: { backgroundColor: COLORS.surface, borderRadius: SIZES.cardRadius, ...SHADOWS.card, overflow: 'hidden' },
  settingItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12, padding: 16,
    borderBottomWidth: 1, borderBottomColor: COLORS.border,
  },
  settingIcon: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  settingLabel: { flex: 1, fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '700' },
  settingRight: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValue: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '800' },
});
