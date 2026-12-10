import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Page, PageHeader, SectionTitle } from '../components/Page';
import { useLanguage } from '../i18n';
import { colors, shadow } from '../theme';

export default function RecipesScreen() {
  const { t } = useLanguage();
  const recipes = [
    ['🍛', t('chicken'), '40 min · Facile', t('chickenTag'), '#F8E9D5'],
    ['🥗', t('salad'), `15 min · ${t('veryEasy')}`, t('saladTag'), '#E4EFE5'],
    ['🥞', t('pancakes'), '20 min · Facile', t('breakfast'), '#F4E5E5'],
  ];
  return <Page><PageHeader eyebrow={t('inspiration')} title={t('recipes')} subtitle={t('recipesSubtitle')} icon="♡" />
    <View style={styles.search}><Text style={styles.searchIcon}>⌕</Text><Text style={styles.searchText}>{t('search')}</Text><Text style={styles.filter}>☷</Text></View>
    <View style={styles.chips}><Text style={styles.chipActive}>{t('filterAll')}</Text><Text style={styles.chip}>{t('quick')}</Text><Text style={styles.chip}>{t('vegetarian')}</Text><Text style={styles.chip}>{t('favorites')}</Text></View>
    <SectionTitle title={t('cookSoon')} action={t('recipesCount')} />
    {recipes.map(([emoji, name, meta, tag, bg]) => <View style={styles.card} key={name}><View style={[styles.art, { backgroundColor: bg }]}><Text style={styles.emoji}>{emoji}</Text><View style={styles.heart}><Text style={{ color: colors.green }}>♡</Text></View></View><View style={styles.info}><Text style={styles.tag}>{tag}</Text><Text style={styles.name}>{name}</Text><Text style={styles.meta}>◷  {meta}</Text></View></View>)}
  </Page>;
}
const styles = StyleSheet.create({ search: { height: 52, backgroundColor: colors.surface, borderRadius: 16, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, ...shadow }, searchIcon: { fontSize: 24, color: colors.green, marginRight: 10 }, searchText: { flex: 1, color: '#9BA19B', fontSize: 13 }, filter: { color: colors.green, fontSize: 20 }, chips: { flexDirection: 'row', gap: 8, marginTop: 14 }, chipActive: { overflow: 'hidden', backgroundColor: colors.green, color: '#fff', fontWeight: '700', fontSize: 11, paddingVertical: 9, paddingHorizontal: 14, borderRadius: 14 }, chip: { overflow: 'hidden', backgroundColor: colors.surface, color: colors.muted, fontWeight: '700', fontSize: 11, paddingVertical: 9, paddingHorizontal: 14, borderRadius: 14 }, card: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.surface, borderRadius: 20, padding: 11, marginBottom: 12, ...shadow }, art: { width: 86, height: 86, borderRadius: 16, alignItems: 'center', justifyContent: 'center' }, emoji: { fontSize: 40 }, heart: { position: 'absolute', top: 6, right: 6, width: 23, height: 23, borderRadius: 12, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center' }, info: { flex: 1, paddingLeft: 13 }, tag: { fontSize: 8, letterSpacing: 1, fontWeight: '800', color: colors.orange }, name: { color: colors.ink, fontWeight: '800', fontSize: 14, marginTop: 6 }, meta: { color: colors.muted, fontSize: 11, marginTop: 7 } });
