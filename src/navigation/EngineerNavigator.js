import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import EngineerDashboard from '../screens/engineer/EngineerDashboard';
import CheckInScreen from '../screens/engineer/CheckInScreen';
import AttendanceListScreen from '../screens/engineer/AttendanceListScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();
const TAB_BAR_STYLE = { backgroundColor: '#F0F0F0', borderTopColor: '#D0D0D0', borderTopWidth: 1, paddingBottom: 8, paddingTop: 8, height: 65 };

function AttendanceStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="AttendanceList" component={AttendanceListScreen} />
      <Stack.Screen name="CheckIn" component={CheckInScreen} />
    </Stack.Navigator>
  );
}

export default function EngineerNavigator() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false, tabBarStyle: TAB_BAR_STYLE,
      tabBarActiveTintColor: '#00D4FF', tabBarInactiveTintColor: '#888888',
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      tabBarIcon: ({ color, size }) => {
        const icons = { Dashboard: 'grid', Attendance: 'people', Notifications: 'notifications' };
        return <Ionicons name={icons[route.name]} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="Dashboard" component={EngineerDashboard} />
      <Tab.Screen name="Attendance" component={AttendanceStack} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}