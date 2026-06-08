import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet, Switch,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';
import { REMINDERS } from '../data/plants';

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TODAY_INDEX = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1;
const FILTERS = ['All', 'Water', 'Mist', 'Fertilize'];

const REMINDER_TYPE_META = {
  water: { icon: 'water', color: COLORS.accentBlue, bg: '#E0F2FE' },
  mist: { icon: 'cloud', color: COLORS.primaryLight, bg: '#CCFBF1' },
  fertilize: { icon: 'flask', color: COLORS.accentOrange, bg: '#FFEDD5' },
  rotate: { icon: 'sync', color: COLORS.primary, bg: COLORS.primaryPale },
  trim: { icon: 'cut', color: COLORS.secondary, bg: '#F9E8D8' },
  wipe: { icon: 'sparkles', color: COLORS.secondaryLight, bg: '#FEF9E7' },
};

export default function RemindersScreen() {
  const [notifications, setNotifications] = useState(true);
  const [selectedDay, setSelectedDay] = useState(TODAY_INDEX);
  const [selectedType, setSelectedType] = useState('All');
  const [completedReminderIds, setCompletedReminderIds] = useState([]);

  const filteredReminders = REMINDERS.filter(reminder => (
    selectedType === 'All' || reminder.type === selectedType.toLowerCase()
  ));

  const todayReminders = filteredReminders.filter(r => r.day === 'Today');
  const tomorrowReminders = filteredReminders.filter(r => r.day === 'Tomorrow');
  const upcomingReminders = filteredReminders.filter(r => r.day !== 'Today' && r.day !== 'Tomorrow');
  const urgentCount = REMINDERS.filter(r => r.urgent).length;

  const toggleReminder = reminderId => {
    setCompletedReminderIds(prev => (
      prev.includes(reminderId)
        ? prev.filter(id => id !== reminderId)
        : [...prev, reminderId]
    ));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <View style={styles.header}>
          <View>
            <Text style={styles.headerSub}>Stay on schedule</Text>
            <Text style={styles.headerTitle}>Reminders</Text>
          </View>
          <View style={styles.notifToggle}>
            <Ionicons
              name={notifications ? 'notifications' : 'notifications-off'}
              size={20}
              color={notifications ? COLORS.primary : COLORS.textLight}
            />
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: COLORS.border, true: COLORS.primaryLight }}
              thumbColor={COLORS.white}
              style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
            />
          </View>
        </View>

        <LinearGradient colors={GRADIENTS.mint} style={styles.focusCard}>
          <View>
            <Text style={styles.focusTitle}>Care focus</Text>
            <Text style={styles.focusText}>{urgentCount > 0 ? 'Water urgent plants first, then finish the evening misting task.' : 'All plants are on track today.'}</Text>
          </View>
          <View style={styles.focusBadge}>
            <Text style={styles.focusBadgeValue}>{REMINDERS.length}</Text>
            <Text style={styles.focusBadgeLabel}>tasks</Text>
          </View>
        </LinearGradient>

        <View style={styles.overviewRow}>
          <MiniStat label="Today" value={REMINDERS.filter(r => r.day === 'Today').length} icon="calendar" color={COLORS.primary} />
          <MiniStat label="Urgent" value={urgentCount} icon="alert-circle" color={COLORS.accentRed} />
          <MiniStat label="Done" value={completedReminderIds.length} icon="checkmark-done" color={COLORS.healthy} />
        </View>

        <View style={styles.calendarCard}>
          <Text style={styles.calendarMonth}>
            {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </Text>
          <View style={styles.weekRow}>
            {WEEK_DAYS.map((day, idx) => {
              const isToday = idx === TODAY_INDEX;
              const isSelected = idx === selectedDay;
              const date = new Date();
              date.setDate(date.getDate() - TODAY_INDEX + idx);
              return (
                <TouchableOpacity
                  key={day}
                  style={[styles.dayCell, isSelected && styles.dayCellSelected]}
                  onPress={() => setSelectedDay(idx)}
                  activeOpacity={0.85}
                >
                  <Text style={[styles.dayName, isSelected && styles.dayNameSelected]}>{day}</Text>
                  <Text style={[styles.dayNum, isSelected && styles.dayNumSelected]}>
                    {date.getDate()}
                  </Text>
                  {isToday && <View style={[styles.todayDot, isSelected && styles.todayDotSelected]} />}
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {FILTERS.map(filter => {
            const active = selectedType === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setSelectedType(filter)}
                activeOpacity={0.85}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{filter}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        <ReminderGroup
          title="Today"
          reminders={todayReminders}
          completedReminderIds={completedReminderIds}
          onToggle={toggleReminder}
        />

        <ReminderGroup
          title="Tomorrow"
          reminders={tomorrowReminders}
          completedReminderIds={completedReminderIds}
          onToggle={toggleReminder}
        />

        <ReminderGroup
          title="Upcoming"
          reminders={upcomingReminders}
          completedReminderIds={completedReminderIds}
          onToggle={toggleReminder}
        />

        {filteredReminders.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyEmoji}>🌱</Text>
            <Text style={styles.emptyTitle}>No reminders in this filter</Text>
            <Text style={styles.emptyText}>Try selecting All to see every upcoming plant task.</Text>
          </View>
        )}

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function MiniStat({ label, value, icon, color }) {
  return (
    <View style={styles.miniStat}>
      <View style={[styles.miniIcon, { backgroundColor: `${color}18` }]}> 
        <Ionicons name={icon} size={16} color={color} />
      </View>
      <Text style={styles.miniValue}>{value}</Text>
      <Text style={styles.miniLabel}>{label}</Text>
    </View>
  );
}

function ReminderGroup({ title, reminders, completedReminderIds, onToggle }) {
  if (reminders.length === 0) return null;
  const urgentCount = reminders.filter(r => r.urgent).length;

  return (
    <View style={styles.group}>
      <View style={styles.groupHeader}>
        <Text style={styles.groupTitle}>{title}</Text>
        {urgentCount > 0 && (
          <View style={styles.groupBadge}>
            <Text style={styles.groupBadgeText}>{urgentCount} urgent</Text>
          </View>
        )}
        <Text style={styles.groupCount}>{reminders.length} tasks</Text>
      </View>
      <View style={styles.reminderList}>
        {reminders.map(reminder => {
          const meta = REMINDER_TYPE_META[reminder.type] || REMINDER_TYPE_META.water;
          const isDone = completedReminderIds.includes(reminder.id);
          return (
            <View key={reminder.id} style={[styles.reminderItem, reminder.urgent && styles.reminderUrgent, isDone && styles.reminderDone]}>
              <View style={[styles.reminderIcon, { backgroundColor: meta.bg }]}> 
                <Ionicons name={meta.icon} size={20} color={meta.color} />
              </View>
              <View style={styles.reminderInfo}>
                <Text style={[styles.reminderLabel, isDone && styles.reminderLabelDone]}>{reminder.label}</Text>
                <View style={styles.reminderMeta}>
                  <Text style={styles.reminderEmoji}>{reminder.emoji}</Text>
                  <Text style={styles.reminderPlant}>{reminder.plantName}</Text>
                  <Text style={styles.dot}>·</Text>
                  <Text style={styles.reminderTime}>{reminder.time}</Text>
                </View>
              </View>
              {reminder.urgent && !isDone && (
                <View style={styles.urgentPill}>
                  <Text style={styles.urgentPillText}>Now</Text>
                </View>
              )}
              <TouchableOpacity
                style={[styles.checkBtn, isDone && styles.checkBtnDone]}
                onPress={() => onToggle(reminder.id)}
                activeOpacity={0.8}
              >
                <Ionicons name={isDone ? 'checkmark' : 'ellipse-outline'} size={16} color={isDone ? COLORS.white : COLORS.textLight} />
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingHorizontal: SIZES.md },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: SIZES.md, paddingBottom: SIZES.sm,
  },
  headerSub: { fontSize: SIZES.small, color: COLORS.textLight, fontWeight: '600' },
  headerTitle: { fontSize: SIZES.display, fontWeight: '900', color: COLORS.textDark, letterSpacing: -1 },
  notifToggle: { flexDirection: 'row', alignItems: 'center', gap: 4 },

  focusCard: {
    borderRadius: SIZES.cardRadius, padding: SIZES.md, marginVertical: SIZES.sm,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: COLORS.border,
  },
  focusTitle: { fontSize: SIZES.caption, color: COLORS.primary, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },
  focusText: { fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '700', lineHeight: 21, maxWidth: 240, marginTop: 3 },
  focusBadge: { width: 62, height: 62, borderRadius: 22, backgroundColor: COLORS.primary, alignItems: 'center', justifyContent: 'center' },
  focusBadgeValue: { fontSize: SIZES.heading, color: COLORS.white, fontWeight: '900' },
  focusBadgeLabel: { fontSize: 10, color: 'rgba(255,255,255,0.78)', fontWeight: '700' },

  overviewRow: { flexDirection: 'row', gap: 10, marginBottom: SIZES.sm },
  miniStat: { flex: 1, backgroundColor: COLORS.surface, borderRadius: 18, padding: 12, alignItems: 'center', ...SHADOWS.card },
  miniIcon: { width: 30, height: 30, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 4 },
  miniValue: { fontSize: SIZES.subheading, fontWeight: '900', color: COLORS.textDark },
  miniLabel: { fontSize: 10, color: COLORS.textLight, fontWeight: '800' },

  calendarCard: {
    backgroundColor: COLORS.surface, borderRadius: SIZES.cardRadius,
    padding: SIZES.md, marginVertical: SIZES.sm, ...SHADOWS.soft,
  },
  calendarMonth: { fontSize: SIZES.small, fontWeight: '700', color: COLORS.textMed, marginBottom: SIZES.sm },
  weekRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayCell: { alignItems: 'center', paddingVertical: 8, paddingHorizontal: 6, borderRadius: 14, minWidth: 38 },
  dayCellSelected: { backgroundColor: COLORS.primary },
  dayName: { fontSize: 11, fontWeight: '700', color: COLORS.textLight, marginBottom: 4 },
  dayNameSelected: { color: 'rgba(255,255,255,0.82)' },
  dayNum: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  dayNumSelected: { color: COLORS.white },
  todayDot: { width: 5, height: 5, borderRadius: 2.5, backgroundColor: COLORS.primary, marginTop: 3 },
  todayDotSelected: { backgroundColor: COLORS.white },

  filterRow: { gap: 8, paddingVertical: 8 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: 100,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
  },
  filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: SIZES.small, color: COLORS.textMed, fontWeight: '800' },
  filterTextActive: { color: COLORS.white },

  group: { marginTop: SIZES.lg },
  groupHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: SIZES.sm },
  groupTitle: { fontSize: SIZES.subheading, fontWeight: '800', color: COLORS.textDark },
  groupBadge: { borderRadius: 100, paddingHorizontal: 8, paddingVertical: 2, backgroundColor: COLORS.accentRed },
  groupBadgeText: { fontSize: 11, color: COLORS.white, fontWeight: '800' },
  groupCount: { fontSize: SIZES.caption, color: COLORS.textLight, marginLeft: 'auto', fontWeight: '700' },

  reminderList: { gap: 10 },
  reminderItem: {
    flexDirection: 'row', alignItems: 'center', gap: 12,
    backgroundColor: COLORS.surface, borderRadius: 18, padding: 14, ...SHADOWS.card,
  },
  reminderUrgent: { borderWidth: 1.5, borderColor: '#FCA5A5', backgroundColor: '#FFF7F7' },
  reminderDone: { opacity: 0.66 },
  reminderIcon: { width: 44, height: 44, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  reminderInfo: { flex: 1 },
  reminderLabel: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  reminderLabelDone: { textDecorationLine: 'line-through', color: COLORS.textLight },
  reminderMeta: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  reminderEmoji: { fontSize: 12 },
  reminderPlant: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '600' },
  dot: { fontSize: SIZES.caption, color: COLORS.textLight },
  reminderTime: { fontSize: SIZES.caption, color: COLORS.textLight, fontWeight: '600' },
  urgentPill: {
    backgroundColor: '#FEE2E2', borderRadius: 100, paddingHorizontal: 8, paddingVertical: 4,
  },
  urgentPillText: { fontSize: 11, color: COLORS.accentRed, fontWeight: '900' },
  checkBtn: {
    width: 32, height: 32, borderRadius: 12, backgroundColor: COLORS.surfaceAlt,
    alignItems: 'center', justifyContent: 'center',
  },
  checkBtnDone: { backgroundColor: COLORS.healthy },

  emptyState: {
    backgroundColor: COLORS.surface, borderRadius: SIZES.cardRadius, padding: SIZES.lg,
    alignItems: 'center', marginTop: SIZES.lg, borderWidth: 1, borderColor: COLORS.border,
  },
  emptyEmoji: { fontSize: 34, marginBottom: 6 },
  emptyTitle: { fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '900' },
  emptyText: { fontSize: SIZES.small, color: COLORS.textLight, textAlign: 'center', marginTop: 4 },
});
