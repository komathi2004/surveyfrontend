import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import StakeholderDashboard from '../screens/stakeholder/StakeholderDashboard';
import StakeholderSurveysScreen from '../screens/stakeholder/StakeholderSurveysScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const TAB_BAR_STYLE = { backgroundColor: '#F0F0F0', borderTopColor: '#D0D0D0', borderTopWidth: 1, paddingBottom: 8, paddingTop: 8, height: 65 };

export default function StakeholderNavigator() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false, tabBarStyle: TAB_BAR_STYLE,
      tabBarActiveTintColor: '#00D4FF', tabBarInactiveTintColor: '#888888',
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      tabBarIcon: ({ color, size }) => {
        const icons = { Dashboard: 'grid', Surveys: 'clipboard', Notifications: 'notifications' };
        return <Ionicons name={icons[route.name]} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="Dashboard" component={StakeholderDashboard} />
      <Tab.Screen name="Surveys" component={StakeholderSurveysScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}