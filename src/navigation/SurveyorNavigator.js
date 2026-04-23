import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import SurveyorDashboard from '../screens/surveyor/SurveyorDashboard';
import MySurveysScreen from '../screens/surveyor/MySurveysScreen';
import SurveyorDetailScreen from '../screens/surveyor/SurveyDetailScreen';
import StartSurveyScreen from '../screens/surveyor/StartSurveyScreen';
import SubmitSurveyScreen from '../screens/surveyor/SubmitSurveyScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_BAR_STYLE = { backgroundColor: '#F0F0F0', borderTopColor: '#D0D0D0', borderTopWidth: 1, paddingBottom: 8, paddingTop: 8, height: 65 };

function SurveysStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MySurveysList" component={MySurveysScreen} />
      <Stack.Screen name="SurveyDetail" component={SurveyorDetailScreen} />
      <Stack.Screen name="StartSurvey" component={StartSurveyScreen} />
      <Stack.Screen name="SubmitSurvey" component={SubmitSurveyScreen} />
    </Stack.Navigator>
  );
}

export default function SurveyorNavigator() {
  return (
    <Tab.Navigator screenOptions={({ route }) => ({
      headerShown: false, tabBarStyle: TAB_BAR_STYLE,
      tabBarActiveTintColor: '#00D4FF', tabBarInactiveTintColor: '#888888',
      tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
      tabBarIcon: ({ color, size }) => {
        const icons = { Dashboard: 'grid', 'My Surveys': 'clipboard', Notifications: 'notifications' };
        return <Ionicons name={icons[route.name]} size={size} color={color} />;
      },
    })}>
      <Tab.Screen name="Dashboard" component={SurveyorDashboard} />
      <Tab.Screen name="My Surveys" component={SurveysStack} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}