import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ActivityIndicator, View } from 'react-native';
import { useAuth } from '../context/AuthContext';
import LoginScreen from '../screens/auth/LoginScreen';
import OTPScreen from '../screens/auth/OTPScreen';
import ManagerNavigator from './ManagerNavigator';
import SurveyorNavigator from './SurveyorNavigator';
import StakeholderNavigator from './StakeholderNavigator';
import EngineerNavigator from './EngineerNavigator';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  const { user, loading } = useAuth();

  if (loading) return <View style={{ flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'#FFFFFF' }}><ActivityIndicator size="large" color="#00D4FF" /></View>;

  const getRoleNavigator = () => {
    if (!user) return null;
    switch (user.role) {
      case 'manager': return <Stack.Screen name="Manager" component={ManagerNavigator} />;
      case 'surveyor': return <Stack.Screen name="Surveyor" component={SurveyorNavigator} />;
      case 'stakeholder': return <Stack.Screen name="Stakeholder" component={StakeholderNavigator} />;
      case 'site_engineer': return <Stack.Screen name="Engineer" component={EngineerNavigator} />;
      default: return null;
    }
  };

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="OTP" component={OTPScreen} />
        </>
      ) : (
        getRoleNavigator()
      )}
    </Stack.Navigator>
  );
}