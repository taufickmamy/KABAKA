import React from 'react';
import { StyleSheet, Text } from 'react-native';
import { Tabs } from 'expo-router';
import { useLanguage } from '../../i18n';
import { colors } from '../../theme';

const tabIcons = {
  index: '⌂',
  planning: '▦',
  recipes: '♡',
  shopping: '▣',
  profile: '○',
};

function TabIcon({ routeName, focused, color }) {
  return <Text style={[styles.icon, { color }, focused && styles.iconFocused]}>{tabIcons[routeName]}</Text>;
}

function HomeTabIcon(props) { return <TabIcon routeName="index" {...props} />; }
function PlanningTabIcon(props) { return <TabIcon routeName="planning" {...props} />; }
function RecipesTabIcon(props) { return <TabIcon routeName="recipes" {...props} />; }
function ShoppingTabIcon(props) { return <TabIcon routeName="shopping" {...props} />; }
function ProfileTabIcon(props) { return <TabIcon routeName="profile" {...props} />; }

export default function TabLayout() {
  const { t } = useLanguage();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: '#989F99',
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: styles.item,
      }}
    >
      <Tabs.Screen name="index" options={{ title: t('tabHome'), tabBarIcon: HomeTabIcon }} />
      <Tabs.Screen name="planning" options={{ title: t('tabPlanning'), tabBarIcon: PlanningTabIcon }} />
      <Tabs.Screen name="recipes" options={{ title: t('tabRecipes'), tabBarIcon: RecipesTabIcon }} />
      <Tabs.Screen name="shopping" options={{ title: t('tabShopping'), tabBarIcon: ShoppingTabIcon }} />
      <Tabs.Screen name="profile" options={{ title: t('tabProfile'), tabBarIcon: ProfileTabIcon }} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: { height: 72, paddingTop: 8, paddingBottom: 8, backgroundColor: '#FFFEFB', borderTopColor: '#ECEBE5', borderTopWidth: 1, elevation: 12 },
  item: { paddingTop: 1 },
  label: { fontSize: 10, fontWeight: '700', marginTop: 2 },
  icon: { fontSize: 22, lineHeight: 25 },
  iconFocused: { fontWeight: '800' },
});
