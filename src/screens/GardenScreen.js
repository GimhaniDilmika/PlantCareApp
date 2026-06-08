import React, { useMemo, useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, StyleSheet,
  TextInput, StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';
import { PLANTS, TIPS } from '../data/plants';
import PlantCard from '../components/PlantCard';
import TipCard from '../components/TipCard';

const FILTERS = ['All', 'Need Water', 'Healthy', 'Easy Care'];

export default function GardenScreen({ navigation }) {
  const [search, setSearch] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [completedTasks, setCompletedTasks] = useState([]);

  const greeting = useMemo(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good Morning';
    if (h < 17) return 'Good Afternoon';
    return 'Good Evening';
  }, []);

  const urgentPlants = PLANTS.filter(p => p.hydration < 25);
  const todayTasks = PLANTS.flatMap(p =>
    p.tasks.filter(t => t.dueToday).map(t => ({
      ...t,
      key: `${p.id}-${t.type}`,
      plantName: p.nickname,
      emoji: p.emoji,
      plantId: p.id,
    }))
  );

  const visiblePlants = PLANTS.filter(plant => {
    const term = search.trim().toLowerCase();
    const matchesSearch = !term || [plant.name, plant.nickname, plant.location, plant.species]
      .join(' ')
      .toLowerCase()
      .includes(term);

    const matchesFilter =
      selectedFilter === 'All' ||
      (selectedFilter === 'Need Water' && plant.hydration < 35) ||
      (selectedFilter === 'Healthy' && plant.health === 'healthy') ||
      (selectedFilter === 'Easy Care' && plant.difficulty.toLowerCase().includes('easy'));

    return matchesSearch && matchesFilter;
  });

  const averageHydration = Math.round(
    PLANTS.reduce((total, plant) => total + plant.hydration, 0) / PLANTS.length
  );

  const dailyTip = TIPS[new Date().getDate() % TIPS.length];

  const toggleTask = taskKey => {
    setCompletedTasks(prev => (
      prev.includes(taskKey)
        ? prev.filter(id => id !== taskKey)
        : [...prev, taskKey]
    ));
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{greeting} 🌤</Text>
            <Text style={styles.headerTitle}>My Garden</Text>
            <Text style={styles.headerCaption}>Track care, hydration and daily plant tasks</Text>
          </View>
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => navigation.navigate('AddPlant')}
            activeOpacity={0.85}
          >
            <Ionicons name="add" size={26} color={COLORS.white} />
          </TouchableOpacity>
        </View>

        <LinearGradient
          colors={GRADIENTS.primary}
          start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }}
          style={styles.weatherCard}
        >
          <View style={styles.weatherGlow} />
          <View style={styles.weatherLeft}>
            <Text style={styles.weatherCity}>🌿 Colombo, LK</Text>
            <Text style={styles.weatherTemp}>29°C  Partly Cloudy</Text>
            <Text style={styles.weatherNote}>Best time to check soil moisture and leaf health</Text>
          </View>
          <View style={styles.weatherRight}>
            <WeatherStat icon="water" label="72% humidity" />
            <WeatherStat icon="sunny" label="UV Index 8" />
          </View>
        </LinearGradient>

        <View style={styles.summaryRow}>
          <SummaryCard label="Plants" value={PLANTS.length} icon="leaf" color={COLORS.primary} />
          <SummaryCard label="Tasks" value={todayTasks.length} icon="checkbox" color={COLORS.accentBlue} />
          <SummaryCard label="Urgent" value={urgentPlants.length} icon="alert-circle" color={COLORS.accentRed} />
          <SummaryCard label="Hydration" value={`${averageHydration}%`} icon="water" color={COLORS.primaryLight} />
        </View>

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={COLORS.textLight} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search plants, rooms or species"
            placeholderTextColor={COLORS.textLight}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch('')}>
              <Ionicons name="close-circle" size={18} color={COLORS.textLight} />
            </TouchableOpacity>
          )}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {FILTERS.map(filter => {
            const active = selectedFilter === filter;
            return (
              <TouchableOpacity
                key={filter}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setSelectedFilter(filter)}
                activeOpacity={0.85}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>{filter}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {todayTasks.length > 0 && (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Today's Tasks</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{todayTasks.length}</Text>
              </View>
            </View>
            <View style={styles.taskList}>
              {todayTasks.map(task => {
                const done = completedTasks.includes(task.key);
                return (
                  <TouchableOpacity
                    key={task.key}
                    style={[styles.taskItem, task.type === 'water' && styles.taskItemWater, done && styles.taskDoneItem]}
                    onPress={() => navigation.navigate('PlantDetail', { plantId: task.plantId })}
                    activeOpacity={0.86}
                  >
                    <View style={[styles.taskIconWrap, { backgroundColor: taskColor(task.type) + '22' }]}> 
                      <Ionicons name={taskIcon(task.type)} size={18} color={taskColor(task.type)} />
                    </View>
                    <View style={styles.taskInfo}>
                      <Text style={styles.taskPlant}>{task.emoji} {task.plantName}</Text>
                      <Text style={[styles.taskLabel, done && styles.taskLabelDone]}>{task.label}</Text>
                    </View>
                    <TouchableOpacity
                      style={[styles.taskAction, done && styles.taskActionDone]}
                      onPress={() => toggleTask(task.key)}
                      activeOpacity={0.8}
                    >
                      <Ionicons name={done ? 'checkmark-circle' : 'ellipse-outline'} size={16} color={done ? COLORS.white : COLORS.healthy} />
                      <Text style={[styles.taskDone, done && styles.taskDoneTextWhite]}>
                        {done ? 'Done' : 'Mark'}
                      </Text>
                    </TouchableOpacity>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}

        {urgentPlants.length > 0 && (
          <LinearGradient colors={GRADIENTS.urgent} style={styles.urgentBanner}>
            <View style={styles.urgentIconWrap}>
              <Ionicons name="alert-circle" size={20} color={COLORS.accentRed} />
            </View>
            <Text style={styles.urgentText}>
              {urgentPlants.map(p => p.nickname).join(', ')} {urgentPlants.length === 1 ? 'needs' : 'need'} water urgently.
            </Text>
          </LinearGradient>
        )}

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>All Plants</Text>
            <Text style={styles.sectionCount}>{visiblePlants.length} of {PLANTS.length}</Text>
          </View>
          {visiblePlants.length > 0 ? (
            <View style={styles.plantGrid}>
              {visiblePlants.map(plant => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  onPress={() => navigation.navigate('PlantDetail', { plantId: plant.id })}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🔎</Text>
              <Text style={styles.emptyTitle}>No plants found</Text>
              <Text style={styles.emptyText}>Try another search word or filter.</Text>
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Care Tip of the Day</Text>
          <TipCard tip={dailyTip} />
        </View>

        <View style={{ height: 24 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function WeatherStat({ icon, label }) {
  return (
    <View style={styles.weatherStat}>
      <Ionicons name={icon} size={16} color="rgba(255,255,255,0.85)" />
      <Text style={styles.weatherStatText}>{label}</Text>
    </View>
  );
}

function SummaryCard({ label, value, icon, color }) {
  return (
    <View style={styles.summaryCard}>
      <View style={[styles.summaryIcon, { backgroundColor: `${color}18` }]}> 
        <Ionicons name={icon} size={17} color={color} />
      </View>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function taskIcon(type) {
  const map = { water: 'water', mist: 'cloud', fertilize: 'flask', rotate: 'sync', wipe: 'sparkles', trim: 'cut' };
  return map[type] || 'checkmark-circle';
}

function taskColor(type) {
  const map = { water: COLORS.accentBlue, mist: COLORS.primaryLight, fertilize: COLORS.accentOrange, rotate: COLORS.primary, wipe: COLORS.secondaryLight, trim: COLORS.secondary };
  return map[type] || COLORS.primary;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingHorizontal: SIZES.md },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: SIZES.md, paddingBottom: SIZES.sm,
  },
  greeting: { fontSize: SIZES.small, color: COLORS.textLight, fontWeight: '600', letterSpacing: 0.3 },
  headerTitle: { fontSize: SIZES.display, fontWeight: '900', color: COLORS.textDark, letterSpacing: -1.1 },
  headerCaption: { fontSize: SIZES.caption, color: COLORS.textMed, marginTop: 2 },
  addBtn: {
    width: 50, height: 50, borderRadius: 18, backgroundColor: COLORS.primary,
    alignItems: 'center', justifyContent: 'center', ...SHADOWS.soft,
  },

  weatherCard: {
    borderRadius: 26, padding: SIZES.md, marginVertical: SIZES.sm,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    overflow: 'hidden', ...SHADOWS.medium,
  },
  weatherGlow: {
    position: 'absolute', width: 130, height: 130, borderRadius: 65,
    backgroundColor: 'rgba(255,255,255,0.12)', right: -35, top: -45,
  },
  weatherLeft: { flex: 1, paddingRight: 8 },
  weatherCity: { fontSize: SIZES.caption, color: 'rgba(255,255,255,0.78)', fontWeight: '700', letterSpacing: 0.5, marginBottom: 4 },
  weatherTemp: { fontSize: SIZES.subheading, color: COLORS.white, fontWeight: '800', marginBottom: 4 },
  weatherNote: { fontSize: SIZES.caption, color: 'rgba(255,255,255,0.78)', lineHeight: 16 },
  weatherRight: { gap: 8, alignItems: 'flex-end' },
  weatherStat: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  weatherStatText: { fontSize: SIZES.caption, color: 'rgba(255,255,255,0.88)', fontWeight: '600' },

  summaryRow: { flexDirection: 'row', gap: 8, marginTop: SIZES.sm },
  summaryCard: {
    flex: 1, backgroundColor: COLORS.surface, borderRadius: 18, paddingVertical: 12,
    alignItems: 'center', ...SHADOWS.card,
  },
  summaryIcon: { width: 30, height: 30, borderRadius: 11, alignItems: 'center', justifyContent: 'center', marginBottom: 5 },
  summaryValue: { fontSize: SIZES.subheading, fontWeight: '900', color: COLORS.textDark },
  summaryLabel: { fontSize: 10, color: COLORS.textLight, fontWeight: '700', marginTop: 1 },

  searchBox: {
    marginTop: SIZES.md, backgroundColor: COLORS.surface, borderRadius: 18,
    paddingHorizontal: 14, height: 52, flexDirection: 'row', alignItems: 'center', gap: 10,
    borderWidth: 1, borderColor: COLORS.border, ...SHADOWS.card,
  },
  searchInput: { flex: 1, fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '500' },
  filterRow: { gap: 8, paddingTop: 12, paddingBottom: 2 },
  filterChip: {
    paddingHorizontal: 14, paddingVertical: 9, borderRadius: SIZES.pillRadius,
    backgroundColor: COLORS.surface, borderWidth: 1, borderColor: COLORS.border,
  },
  filterChipActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  filterText: { fontSize: SIZES.small, color: COLORS.textMed, fontWeight: '700' },
  filterTextActive: { color: COLORS.white },

  section: { marginTop: SIZES.lg },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: SIZES.sm, gap: 8 },
  sectionTitle: { fontSize: SIZES.subheading, fontWeight: '800', color: COLORS.textDark },
  sectionCount: { fontSize: SIZES.small, color: COLORS.textLight, fontWeight: '600' },
  badge: {
    backgroundColor: COLORS.primary, borderRadius: 100,
    paddingHorizontal: 8, paddingVertical: 2,
  },
  badgeText: { fontSize: 11, color: COLORS.white, fontWeight: '800' },

  taskList: { gap: 10 },
  taskItem: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: COLORS.surface,
    borderRadius: 18, padding: 14, gap: 12, ...SHADOWS.card,
    borderLeftWidth: 4, borderLeftColor: COLORS.primaryLight,
  },
  taskItemWater: { borderLeftColor: COLORS.accentBlue },
  taskDoneItem: { opacity: 0.68 },
  taskIconWrap: { width: 40, height: 40, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  taskInfo: { flex: 1 },
  taskPlant: { fontSize: SIZES.small, color: COLORS.textLight, fontWeight: '600' },
  taskLabel: { fontSize: SIZES.body, color: COLORS.textDark, fontWeight: '700' },
  taskLabelDone: { textDecorationLine: 'line-through', color: COLORS.textLight },
  taskAction: {
    flexDirection: 'row', alignItems: 'center', gap: 4,
    borderRadius: 100, paddingHorizontal: 10, paddingVertical: 7,
    backgroundColor: COLORS.surfaceAlt,
  },
  taskActionDone: { backgroundColor: COLORS.healthy },
  taskDone: { fontSize: SIZES.caption, color: COLORS.healthy, fontWeight: '800' },
  taskDoneTextWhite: { color: COLORS.white },

  urgentBanner: {
    flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: SIZES.md,
    borderRadius: 18, padding: 14,
    borderWidth: 1, borderColor: '#FECACA',
  },
  urgentIconWrap: { width: 34, height: 34, borderRadius: 12, backgroundColor: '#FEE2E2', alignItems: 'center', justifyContent: 'center' },
  urgentText: { flex: 1, fontSize: SIZES.small, color: COLORS.accentRed, fontWeight: '700', lineHeight: 18 },

  plantGrid: {
    flexDirection: 'row', flexWrap: 'wrap', gap: 14,
  },
  emptyState: {
    backgroundColor: COLORS.surface, borderRadius: SIZES.cardRadius, padding: SIZES.lg,
    alignItems: 'center', borderWidth: 1, borderColor: COLORS.border,
  },
  emptyEmoji: { fontSize: 36, marginBottom: 6 },
  emptyTitle: { fontSize: SIZES.body, fontWeight: '800', color: COLORS.textDark },
  emptyText: { fontSize: SIZES.small, color: COLORS.textLight, marginTop: 4 },
});
