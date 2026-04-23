import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function OTPScreen({ route, navigation }) {
  const { mobile } = route.params;
  const { loginWithOTP } = useAuth();
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (otp.length < 4) return Alert.alert('Error', 'Enter valid OTP');
    setLoading(true);
    try {
      await loginWithOTP(mobile, otp);
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Invalid OTP');
    }
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
        <Ionicons name="arrow-back" size={24} color="#00D4FF" />
      </TouchableOpacity>
      <View style={styles.logoBox}>
        <Ionicons name="phone-portrait" size={40} color="#00D4FF" />
      </View>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.sub}>Sent to +91 {mobile}</Text>
      <TextInput
        style={styles.input} placeholder="Enter 6-digit OTP" placeholderTextColor="#888888"
        value={otp} onChangeText={setOtp} keyboardType="numeric" maxLength={6}
        textAlign="center"
      />
      <TouchableOpacity style={styles.btn} onPress={handleVerify} disabled={loading}>
        {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Verify & Login</Text>}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center', padding: 24 },
  back: { position: 'absolute', top: 56, left: 24 },
  logoBox: { width: 80, height: 80, borderRadius: 20, backgroundColor: '#0066CC22', borderWidth: 1, borderColor: '#0066CC44', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  title: { color: '#1A1A1A', fontSize: 24, fontWeight: '800', marginBottom: 8 },
  sub: { color: '#666666', fontSize: 14, marginBottom: 32 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 20, color: '#1A1A1A', fontSize: 28, fontWeight: '800', borderWidth: 1, borderColor: '#D0D0D0', width: '100%', letterSpacing: 12, marginBottom: 20 },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center', width: '100%' },
  btnText: { color: '#000000', fontWeight: '800', fontSize: 16 },
});