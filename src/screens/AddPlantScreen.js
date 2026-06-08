import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, ScrollView, StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SIZES, SHADOWS, GRADIENTS } from '../utils/theme';

const EMOJIS = ['🌿', '🪴', '🌸', '🍃', '🌳', '🌵', '🌺', '🌻', '🍀', '🎋', '🌾', '🌱'];
const LOCATIONS = ['Living Room', 'Bedroom', 'Kitchen', 'Office', 'Balcony', 'Bathroom', 'Hallway'];
const SUNLIGHT = ['Low light', 'Medium', 'Bright indirect', 'Full sun'];
const DIFFICULTY = ['Very Easy', 'Easy', 'Medium', 'Hard'];

export default function AddPlantScreen({ navigation }) {
  const [name, setName] = useState('');
  const [nickname, setNickname] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('🌿');
  const [location, setLocation] = useState('Living Room');
  const [waterDays, setWaterDays] = useState('7');
  const [sunlight, setSunlight] = useState('Bright indirect');
  const [difficulty, setDifficulty] = useState('Easy');

  const canSave = name.trim().length > 1 && location.trim().length > 0;
  const previewName = nickname || name || 'New Plant';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()} activeOpacity={0.85}>
            <Ionicons name="arrow-back" size={22} color={COLORS.textDark} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Add Plant</Text>
          <View style={{ width: 40 }} />
        </View>

        <LinearGradient colors={GRADIENTS.mint} style={styles.previewCard}>
          <View style={styles.previewEmojiWrap}>
            <Text style={styles.previewEmoji}>{selectedEmoji}</Text>
          </View>
          <View style={styles.previewContent}>
            <Text style={styles.previewLabel}>Live Preview</Text>
            <Text style={styles.previewName}>{previewName}</Text>
            <Text style={styles.previewMeta}>{location} · Water every {waterDays} days</Text>
          </View>
        </LinearGradient>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Choose an emoji</Text>
          <View style={styles.emojiGrid}>
            {EMOJIS.map(e => (
              <TouchableOpacity
                key={e}
                style={[styles.emojiBtn, selectedEmoji === e && styles.emojiBtnActive]}
                onPress={() => setSelectedEmoji(e)}
                activeOpacity={0.85}
              >
                <Text style={styles.emojiText}>{e}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Plant Info</Text>
          <InputField label="Plant Name" value={name} onChangeText={setName} placeholder="e.g. Monstera Deliciosa" />
          <InputField label="Nickname" value={nickname} onChangeText={setNickname} placeholder="e.g. Monty" />
        </View>

        <OptionSection
          title="Location"
          options={LOCATIONS}
          selected={location}
          onSelect={setLocation}
        />

        <OptionSection
          title="Sunlight"
          options={SUNLIGHT}
          selected={sunlight}
          onSelect={setSunlight}
        />

        <OptionSection
          title="Care Level"
          options={DIFFICULTY}
          selected={difficulty}
          onSelect={setDifficulty}
        />

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Water every</Text>
          <View style={styles.freqRow}>
            {['3', '5', '7', '10', '14', '21'].map(d => (
              <TouchableOpacity
                key={d}
                style={[styles.freqBtn, waterDays === d && styles.freqBtnActive]}
                onPress={() => setWaterDays(d)}
                activeOpacity={0.85}
              >
                <Text style={[styles.freqNum, waterDays === d && styles.freqNumActive]}>{d}</Text>
                <Text style={[styles.freqLabel, waterDays === d && styles.freqLabelActive]}>days</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.noteCard}>
          <Ionicons name="information-circle" size={18} color={COLORS.primary} />
          <Text style={styles.noteText}>Demo mode: the form is ready for UI testing. To save permanently, connect it to state management or a backend.</Text>
        </View>

        <TouchableOpacity
          style={[styles.saveBtn, !canSave && styles.saveBtnDisabled]}
          onPress={() => navigation.goBack()}
          disabled={!canSave}
          activeOpacity={0.86}
        >
          <Text style={styles.saveBtnText}>Add to Garden 🌿</Text>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

function InputField({ label, value, onChangeText, placeholder }) {
  return (
    <View style={ifStyles.wrap}>
      <Text style={ifStyles.label}>{label}</Text>
      <TextInput
        style={ifStyles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.textLight}
      />
    </View>
  );
}

function OptionSection({ title, options, selected, onSelect }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionLabel}>{title}</Text>
      <View style={styles.optionGrid}>
        {options.map(option => {
          const active = selected === option;
          return (
            <TouchableOpacity
              key={option}
              style={[styles.optionBtn, active && styles.optionBtnActive]}
              onPress={() => onSelect(option)}
              activeOpacity={0.85}
            >
              <Text style={[styles.optionText, active && styles.optionTextActive]}>
                {option}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}

const ifStyles = StyleSheet.create({
  wrap: { marginBottom: SIZES.sm },
  label: { fontSize: SIZES.small, fontWeight: '700', color: COLORS.textMed, marginBottom: 6 },
  input: {
    backgroundColor: COLORS.surface, borderRadius: 16, padding: 14,
    fontSize: SIZES.body, color: COLORS.textDark, borderWidth: 1.5, borderColor: COLORS.border,
    ...SHADOWS.card,
  },
});

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.background },
  scroll: { paddingHorizontal: SIZES.md },

  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingTop: SIZES.md, paddingBottom: SIZES.lg,
  },
  backBtn: {
    width: 40, height: 40, borderRadius: 14, backgroundColor: COLORS.surface,
    alignItems: 'center', justifyContent: 'center', ...SHADOWS.card,
  },
  headerTitle: { fontSize: SIZES.heading, fontWeight: '900', color: COLORS.textDark },

  previewCard: {
    flexDirection: 'row', alignItems: 'center', gap: 14,
    borderRadius: SIZES.cardRadius, padding: SIZES.md, marginBottom: SIZES.lg,
    borderWidth: 1, borderColor: COLORS.border,
  },
  previewEmojiWrap: { width: 68, height: 68, borderRadius: 24, alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(255,255,255,0.75)' },
  previewEmoji: { fontSize: 42 },
  previewContent: { flex: 1 },
  previewLabel: { fontSize: SIZES.caption, color: COLORS.primary, fontWeight: '900', textTransform: 'uppercase', letterSpacing: 0.8 },
  previewName: { fontSize: SIZES.heading, color: COLORS.textDark, fontWeight: '900', marginTop: 2 },
  previewMeta: { fontSize: SIZES.small, color: COLORS.textMed, fontWeight: '600', marginTop: 2 },

  section: { marginBottom: SIZES.lg },
  sectionLabel: { fontSize: SIZES.small, fontWeight: '900', color: COLORS.textMed, marginBottom: SIZES.sm, textTransform: 'uppercase', letterSpacing: 0.8 },

  emojiGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  emojiBtn: {
    width: 52, height: 52, borderRadius: 16, backgroundColor: COLORS.surface,
    alignItems: 'center', justifyContent: 'center', ...SHADOWS.card,
    borderWidth: 2, borderColor: 'transparent',
  },
  emojiBtnActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primaryPale },
  emojiText: { fontSize: 26 },

  optionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optionBtn: {
    paddingHorizontal: 14, paddingVertical: 10, borderRadius: 100,
    backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.border,
  },
  optionBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  optionText: { fontSize: SIZES.small, fontWeight: '700', color: COLORS.textMed },
  optionTextActive: { color: COLORS.white },

  freqRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  freqBtn: {
    flex: 1, minWidth: 50, alignItems: 'center', paddingVertical: 12, borderRadius: 16,
    backgroundColor: COLORS.surface, borderWidth: 1.5, borderColor: COLORS.border,
  },
  freqBtnActive: { backgroundColor: COLORS.primary, borderColor: COLORS.primary },
  freqNum: { fontSize: SIZES.heading, fontWeight: '900', color: COLORS.textDark },
  freqNumActive: { color: COLORS.white },
  freqLabel: { fontSize: 10, color: COLORS.textLight, fontWeight: '700' },
  freqLabelActive: { color: 'rgba(255,255,255,0.78)' },

  noteCard: {
    flexDirection: 'row', alignItems: 'flex-start', gap: 8,
    backgroundColor: COLORS.surfaceAlt, borderRadius: 16, padding: 12,
    marginBottom: SIZES.md, borderWidth: 1, borderColor: COLORS.border,
  },
  noteText: { flex: 1, fontSize: SIZES.caption, color: COLORS.textMed, lineHeight: 17, fontWeight: '600' },

  saveBtn: {
    backgroundColor: COLORS.primary, borderRadius: 18, paddingVertical: 18,
    alignItems: 'center', ...SHADOWS.medium,
  },
  saveBtnDisabled: { backgroundColor: COLORS.border },
  saveBtnText: { fontSize: SIZES.body, fontWeight: '900', color: COLORS.white, letterSpacing: 0.3 },
});
