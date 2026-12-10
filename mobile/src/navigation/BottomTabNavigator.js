import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import PlanningScreen from '../screens/PlanningScreen';
import RecipesScreen from '../screens/RecipesScreen';
import ShoppingScreen from '../screens/ShoppingScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { colors } from '../theme';
import { useLanguage } from '../i18n';

const Tab = createBottomTabNavigator();
const icons = { Accueil: '⌂', Planning: '▦', Recettes: '♡', Courses: '▣', Profil: '○' };

function TabIcon({ name, focused }) {
  return <View style={[styles.iconWrap, focused && styles.iconActive]}><Text style={[styles.icon, focused && styles.iconFocused]}>{icons[name]}</Text></View>;
}

export default function BottomTabNavigator() {
  const { t } = useLanguage();
  const labels = { Accueil: t('tabHome'), Planning: t('tabPlanning'), Recettes: t('tabRecipes'), Courses: t('tabShopping'), Profil: t('tabProfile') };
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.green,
        tabBarInactiveTintColor: '#989F99',
        tabBarIcon: ({ focused }) => <TabIcon name={route.name} focused={focused} />,
        tabBarStyle: styles.tabBar,
        tabBarLabelStyle: styles.label,
        tabBarItemStyle: styles.item,
        tabBarLabel: labels[route.name],
      })}
    >
      <Tab.Screen name="Accueil" component={HomeScreen} />
      <Tab.Screen name="Planning" component={PlanningScreen} />
      <Tab.Screen name="Recettes" component={RecipesScreen} />
      <Tab.Screen name="Courses" component={ShoppingScreen} />
      <Tab.Screen name="Profil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 72,
    paddingTop: 8,
    paddingBottom: 8,
    backgroundColor: '#FFFEFB',
    borderTopColor: '#ECEBE5',
    borderTopWidth: 1,
    elevation: 12,
  },
  item: { paddingTop: 1 },
  label: { fontSize: 10, fontWeight: '700', marginTop: 2 },
  iconWrap: { width: 36, height: 27, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  iconActive: { backgroundColor: colors.greenSoft },
  icon: { color: '#989F99', fontSize: 21, lineHeight: 24, fontWeight: '600' },
  iconFocused: { color: colors.green, fontWeight: '800' },
});
