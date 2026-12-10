import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Page, PageHeader, SectionTitle } from '../components/Page';
import { useLanguage } from '../i18n';
import { colors, shadow } from '../theme';

const dates = ['12', '13', '14', '15', '16', '17', '18'];
export default function PlanningScreen() {
  const { t, language } = useLanguage();
  const days = language === 'fr' ? ['LUN', 'MAR', 'MER', 'JEU', 'VEN', 'SAM', 'DIM'] : ['AL', 'TAL', 'ALAR', 'ALAK', 'ZOM', 'SAB', 'ALAH'];
  const meals = [['☀', t('lunchTitle'), t('riceVeg'), '12:30 · 30 min'], ['◐', t('dinner'), t('soup'), '19:00 · 25 min']];
  return <Page><PageHeader eyebrow={t('organization')} title={t('planning')} subtitle={t('planningSubtitle')} icon="▦" />
    <View style={styles.week}><View style={styles.weekTitle}><Text style={styles.month}>{t('june')}</Text><Text style={styles.weekAction}>‹     ›</Text></View><View style={styles.days}>{days.map((day, i) => <View key={day} style={[styles.day, i === 0 && styles.dayActive]}><Text style={[styles.dayName, i === 0 && styles.activeText]}>{day}</Text><Text style={[styles.date, i === 0 && styles.activeText]}>{dates[i]}</Text></View>)}</View></View>
    <SectionTitle title={t('monday')} action={t('add')} />
    {meals.map(([icon, name, meal, time]) => <View key={name} style={styles.meal}><View style={styles.time}><Text style={styles.icon}>{icon}</Text><View style={styles.line} /></View><View style={styles.mealCard}><Text style={styles.label}>{name.toUpperCase()}</Text><Text style={styles.mealName}>{meal}</Text><Text style={styles.meta}>{time}</Text></View></View>)}
    <View style={styles.progress}><Text style={styles.progressTitle}>{t('thisWeekProgress')}</Text><Text style={styles.progressMeta}>{t('plannedFour')}</Text><View style={styles.track}><View style={styles.fill} /></View></View>
  </Page>;
}
const styles = StyleSheet.create({ week: { backgroundColor: colors.surface, padding: 17, borderRadius: 22, ...shadow }, weekTitle: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }, month: { color: colors.ink, fontSize: 12, fontWeight: '800', letterSpacing: 1 }, weekAction: { color: colors.green, fontSize: 22 }, days: { flexDirection: 'row', justifyContent: 'space-between' }, day: { alignItems: 'center', paddingVertical: 9, width: 37, borderRadius: 14 }, dayActive: { backgroundColor: colors.green }, dayName: { color: colors.muted, fontSize: 9, fontWeight: '700' }, date: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 6 }, activeText: { color: '#fff' }, meal: { flexDirection: 'row', minHeight: 105 }, time: { width: 46, alignItems: 'center', paddingTop: 10 }, icon: { fontSize: 20, color: colors.green }, line: { flex: 1, width: 1, backgroundColor: colors.line, marginTop: 7 }, mealCard: { flex: 1, backgroundColor: colors.surface, borderRadius: 18, padding: 15, marginBottom: 10, ...shadow }, label: { color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1 }, mealName: { color: colors.ink, fontSize: 15, fontWeight: '800', marginTop: 7 }, meta: { color: colors.muted, fontSize: 11, marginTop: 5 }, progress: { backgroundColor: colors.greenSoft, padding: 17, borderRadius: 18, marginTop: 10 }, progressTitle: { color: colors.ink, fontWeight: '800', fontSize: 14 }, progressMeta: { color: colors.muted, fontSize: 12, marginTop: 5 }, track: { height: 7, borderRadius: 5, backgroundColor: '#D2E1D4', marginTop: 13, overflow: 'hidden' }, fill: { width: '57%', height: 7, borderRadius: 5, backgroundColor: colors.green } });
