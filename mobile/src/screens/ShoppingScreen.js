import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Page, PageHeader, SectionTitle } from '../components/Page';
import { useLanguage } from '../i18n';
import { colors, shadow } from '../theme';

export default function ShoppingScreen() {
  const { t } = useLanguage();
  const groups = [[t('fruits'), [[t('tomatoes'), `4 ${t('pieces')}`], [t('avocados'), `2 ${t('pieces')}`], [t('onions'), `3 ${t('pieces')}`]]], [t('grocery'), [[t('riceBasmati'), '1 kg'], [t('coconutMilk'), `2 ${t('boxes')}`]]]];
  return <Page><PageHeader eyebrow={t('shoppingEyebrow')} title={t('shopping')} subtitle={t('shoppingSubtitle')} icon="▣" />
    <View style={styles.summary}><View><Text style={styles.summaryLabel}>{t('weekArticles')}</Text><Text style={styles.summaryTitle}>{t('articlesToBuy')}</Text></View><View style={styles.count}><Text style={styles.countText}>0/8</Text></View></View>
    <View style={styles.progress}><View style={styles.fill} /></View><SectionTitle title={t('list')} action={t('add')} />
    {groups.map(([title, items]) => <View key={title} style={styles.group}><Text style={styles.groupTitle}>{title}</Text>{items.map(([name, amount], i) => <View style={[styles.item, i === 0 && styles.first]} key={name}><View style={styles.check} /><Text style={styles.itemName}>{name}</Text><Text style={styles.amount}>{amount}</Text></View>)}</View>)}
    <View style={styles.note}><Text style={styles.noteIcon}>✦</Text><Text style={styles.noteText}>{t('shoppingNote')}</Text></View>
  </Page>;
}
const styles = StyleSheet.create({ summary: { backgroundColor: colors.green, borderRadius: 22, padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, summaryLabel: { color: '#C9DEC9', fontSize: 9, fontWeight: '800', letterSpacing: 1.4 }, summaryTitle: { color: '#fff', fontSize: 18, fontWeight: '800', marginTop: 8 }, count: { width: 54, height: 54, borderRadius: 18, backgroundColor: '#FFFFFF24', alignItems: 'center', justifyContent: 'center' }, countText: { color: '#fff', fontSize: 14, fontWeight: '800' }, progress: { height: 6, backgroundColor: '#D2E1D4', borderRadius: 4, marginTop: 14, overflow: 'hidden' }, fill: { width: '8%', height: 6, backgroundColor: colors.orange }, group: { backgroundColor: colors.surface, borderRadius: 20, paddingHorizontal: 16, paddingTop: 16, paddingBottom: 5, marginBottom: 12, ...shadow }, groupTitle: { color: colors.orange, fontSize: 10, fontWeight: '800', letterSpacing: 1.1, marginBottom: 7 }, item: { minHeight: 52, borderTopWidth: 1, borderTopColor: colors.line, flexDirection: 'row', alignItems: 'center' }, first: { borderTopWidth: 0 }, check: { width: 21, height: 21, borderRadius: 7, borderWidth: 1.5, borderColor: '#C8D1C9', marginRight: 11 }, itemName: { flex: 1, color: colors.ink, fontSize: 14, fontWeight: '600' }, amount: { color: colors.muted, fontSize: 12 }, note: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, backgroundColor: colors.orangeSoft, borderRadius: 16, marginTop: 3 }, noteIcon: { fontSize: 18, color: colors.green }, noteText: { flex: 1, color: colors.ink, fontSize: 12, lineHeight: 17 } });
