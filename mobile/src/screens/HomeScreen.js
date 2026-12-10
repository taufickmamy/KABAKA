import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Page, PageHeader, SectionTitle } from '../components/Page';
import { useLanguage } from '../i18n';
import { useAuth } from '../context/AuthContext';
import { colors, shadow } from '../theme';

export default function HomeScreen() {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  return <Page>
    <PageHeader eyebrow={t('homeEyebrow')} title={`${language === 'mg' ? 'Manahoana' : 'Bonjour'}, ${user?.firstName || ''}`} subtitle={t('homeSubtitle')} icon="K" />
    <View style={styles.hero}><View style={styles.heroCopy}><Text style={styles.heroKicker}>{t('thisWeek')}</Text><Text style={styles.heroTitle}>{t('easyMeals')}</Text><Text style={styles.heroText}>{t('organized')}</Text><View style={styles.heroButton}><Text style={styles.heroButtonText}>{t('seePlanning')}</Text></View></View><View style={styles.plate}><Text style={styles.plateEmoji}>🥗</Text></View><View style={styles.sparkle}><Text>✦</Text></View></View>
    <SectionTitle title={t('overview')} />
    <View style={styles.stats}><View style={styles.statCard}><Text style={styles.statIcon}>▦</Text><Text style={styles.statNumber}>4 / 7</Text><Text style={styles.statLabel}>{t('planned')}</Text></View><View style={styles.statCard}><Text style={styles.statIcon}>▣</Text><Text style={styles.statNumber}>8</Text><Text style={styles.statLabel}>{t('shoppingToDo')}</Text></View></View>
    <SectionTitle title={t('todayMenu')} action={t('all')} />
    <View style={styles.mealCard}><View style={styles.mealThumb}><Text style={{ fontSize: 30 }}>🍲</Text></View><View style={styles.mealCopy}><Text style={styles.mealTag}>{t('lunch')}</Text><Text style={styles.mealName}>{t('rice')}</Text><Text style={styles.mealMeta}>{t('easyForFour')}</Text></View><Text style={styles.chevron}>›</Text></View>
    <View style={styles.tip}><Text style={styles.tipIcon}>✦</Text><Text style={styles.tipText}><Text style={{ fontWeight: '800' }}>{t('tip')} </Text>{t('tipText')}</Text></View>
  </Page>;
}

const styles = StyleSheet.create({
  hero: { minHeight: 220, borderRadius: 28, backgroundColor: colors.green, padding: 22, overflow: 'hidden', flexDirection: 'row', ...shadow }, heroCopy: { flex: 1, zIndex: 1 }, heroKicker: { color: '#C9DEC9', fontSize: 10, fontWeight: '800', letterSpacing: 1.5 }, heroTitle: { color: '#FFFDF7', fontSize: 24, fontWeight: '800', lineHeight: 30, marginTop: 12 }, heroText: { color: '#DDE9DC', fontSize: 12, marginTop: 8 }, heroButton: { alignSelf: 'flex-start', backgroundColor: '#FFFDF7', borderRadius: 13, paddingVertical: 11, paddingHorizontal: 13, marginTop: 17 }, heroButtonText: { color: colors.green, fontWeight: '800', fontSize: 12 }, plate: { position: 'absolute', right: -19, bottom: 26, width: 152, height: 152, borderRadius: 76, backgroundColor: '#E6B75F', borderWidth: 9, borderColor: '#F7E7C6', alignItems: 'center', justifyContent: 'center' }, plateEmoji: { fontSize: 70 }, sparkle: { position: 'absolute', right: 116, top: 23, backgroundColor: '#F7D48A', width: 26, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' }, stats: { flexDirection: 'row', gap: 12 }, statCard: { flex: 1, backgroundColor: colors.surface, borderRadius: 20, padding: 16, ...shadow }, statIcon: { fontSize: 20, color: colors.green }, statNumber: { color: colors.ink, fontSize: 22, fontWeight: '800', marginTop: 11 }, statLabel: { color: colors.muted, fontSize: 12, marginTop: 3 }, mealCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, padding: 12, borderRadius: 20, ...shadow }, mealThumb: { width: 58, height: 58, borderRadius: 17, backgroundColor: colors.orangeSoft, alignItems: 'center', justifyContent: 'center' }, mealCopy: { flex: 1, marginLeft: 13 }, mealTag: { color: colors.orange, fontSize: 9, fontWeight: '800', letterSpacing: 1 }, mealName: { color: colors.ink, fontSize: 14, fontWeight: '800', marginTop: 5 }, mealMeta: { color: colors.muted, fontSize: 11, marginTop: 4 }, chevron: { color: colors.muted, fontSize: 25, paddingHorizontal: 4 }, tip: { marginTop: 14, backgroundColor: colors.greenSoft, padding: 14, borderRadius: 17, flexDirection: 'row', alignItems: 'center', gap: 10 }, tipIcon: { fontSize: 20, color: colors.green }, tipText: { flex: 1, color: colors.ink, fontSize: 12, lineHeight: 18 },
});
