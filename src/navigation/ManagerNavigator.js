import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ManagerDashboard from '../screens/manager/ManagerDashboard';
import LeadsScreen from '../screens/manager/LeadsScreen';
import LeadDetailScreen from '../screens/manager/LeadDetailScreen';
import CreateLeadScreen from '../screens/manager/CreateLeadScreen';
import AssignLeadScreen from '../screens/manager/AssignLeadScreen';
import SurveysScreen from '../screens/manager/SurveysScreen';
import SurveyDetailScreen from '../screens/manager/SurveyDetailScreen';
import ScheduleSurveyScreen from '../screens/manager/ScheduleSurveyScreen';
import ReassignSurveyScreen from '../screens/manager/ReassignSurveyScreen';
import UsersScreen from '../screens/manager/UsersScreen';
import CreateUserScreen from '../screens/manager/CreateUserScreen';
import ReportsScreen from '../screens/manager/ReportsScreen';
import NotificationsScreen from '../screens/shared/NotificationsScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_BAR_STYLE = {
  backgroundColor: '#F0F0F0',
  borderTopColor: '#D0D0D0',
  borderTopWidth: 1,
  paddingBottom: 8,
  paddingTop: 8,
  height: 65,
};

function LeadsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="LeadsList" component={LeadsScreen} />
      <Stack.Screen name="LeadDetail" component={LeadDetailScreen} />
      <Stack.Screen name="CreateLead" component={CreateLeadScreen} />
      <Stack.Screen name="AssignLead" component={AssignLeadScreen} />
    </Stack.Navigator>
  );
}

function SurveysStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="SurveysList" component={SurveysScreen} />
      <Stack.Screen name="SurveyDetail" component={SurveyDetailScreen} />
      <Stack.Screen name="ScheduleSurvey" component={ScheduleSurveyScreen} />
      <Stack.Screen name="ReassignSurvey" component={ReassignSurveyScreen} />
    </Stack.Navigator>
  );
}

function UsersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UsersList" component={UsersScreen} />
      <Stack.Screen name="CreateUser" component={CreateUserScreen} />
    </Stack.Navigator>
  );
}

export default function ManagerNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: TAB_BAR_STYLE,
        tabBarActiveTintColor: '#00D4FF',
        tabBarInactiveTintColor: '#888888',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '600' },
        tabBarIcon: ({ color, size }) => {
          const icons = { Dashboard: 'grid', Leads: 'people', Surveys: 'clipboard', Users: 'person-circle', Reports: 'bar-chart', Notifications: 'notifications' };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={ManagerDashboard} />
      <Tab.Screen name="Leads" component={LeadsStack} />
      <Tab.Screen name="Surveys" component={SurveysStack} />
      <Tab.Screen name="Users" component={UsersStack} />
      <Tab.Screen name="Reports" component={ReportsScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
    </Tab.Navigator>
  );
}