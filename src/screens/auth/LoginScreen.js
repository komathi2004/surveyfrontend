import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { sendOTP } from '../../api/api';

export default function LoginScreen({ navigation }) {
  const { loginWithPassword } = useAuth();
  const [tab, setTab] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePasswordLogin = async () => {
    if (!password || (!email && !mobile)) return Alert.alert('Error', 'Fill all fields');
    setLoading(true);
    try {
      await loginWithPassword(email || undefined, mobile || undefined, password);
    } catch (e) {
      Alert.alert('Login Failed', e.response?.data?.message || 'Check credentials');
    }
    setLoading(false);
  };

  const handleSendOTP = async () => {
    if (!mobile) return Alert.alert('Error', 'Enter mobile number');
    setLoading(true);
    try {
      await sendOTP(mobile);
      navigation.navigate('OTP', { mobile });
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed to send OTP');
    }
    setLoading(false);
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView style={styles.container} contentContainerStyle={{ flexGrow: 1 }} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <View style={styles.logoBox}>
            <Ionicons name="shield-checkmark" size={40} color="#00D4FF" />
          </View>
          <Text style={styles.appName}>PENTAGON</Text>
          <Text style={styles.tagline}>Survey & Workforce Management</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.tabRow}>
            {['password', 'otp'].map((t) => (
              <TouchableOpacity key={t} style={[styles.tab, tab === t && styles.tabActive]} onPress={() => setTab(t)}>
                <Text style={[styles.tabText, tab === t && styles.tabTextActive]}>{t === 'password' ? 'Password' : 'OTP Login'}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {tab === 'password' ? (
            <>
              <Text style={styles.label}>Email or Mobile</Text>
              <TextInput style={styles.input} placeholder="Email address" placeholderTextColor="#888888" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
              <TextInput style={styles.input} placeholder="or Mobile number" placeholderTextColor="#888888" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
              <Text style={styles.label}>Password</Text>
              <View style={styles.passRow}>
                <TextInput style={[styles.input, { flex: 1, marginBottom: 0 }]} placeholder="Password" placeholderTextColor="#888888" value={password} onChangeText={setPassword} secureTextEntry={!showPass} />
                <TouchableOpacity onPress={() => setShowPass(!showPass)} style={styles.eyeBtn}>
                  <Ionicons name={showPass ? 'eye-off' : 'eye'} size={20} color="#666666" />
                </TouchableOpacity>
              </View>
              <TouchableOpacity style={styles.btn} onPress={handlePasswordLogin} disabled={loading}>
                {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Sign In</Text>}
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text style={styles.label}>Mobile Number</Text>
              <TextInput style={styles.input} placeholder="10-digit mobile" placeholderTextColor="#888888" value={mobile} onChangeText={setMobile} keyboardType="phone-pad" />
              <TouchableOpacity style={styles.btn} onPress={handleSendOTP} disabled={loading}>
                {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Send OTP</Text>}
              </TouchableOpacity>
            </>
          )}

          <View style={styles.hint}>
            <Ionicons name="information-circle-outline" size={14} color="#888888" />
            <Text style={styles.hintText}>  manager@pentagon.com / Manager@123</Text>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { alignItems: 'center', paddingTop: 80, paddingBottom: 40 },
  logoBox: { width: 80, height: 80, borderRadius: 20, backgroundColor: '#0066CC22', borderWidth: 1, borderColor: '#0066CC44', justifyContent: 'center', alignItems: 'center', marginBottom: 16 },
  appName: { color: '#1A1A1A', fontSize: 28, fontWeight: '900', letterSpacing: 6 },
  tagline: { color: '#888888', fontSize: 12, marginTop: 4, letterSpacing: 1 },
  card: { backgroundColor: '#F5F5F5', borderRadius: 24, marginHorizontal: 20, padding: 24, borderWidth: 1, borderColor: '#D0D0D0' },
  tabRow: { flexDirection: 'row', backgroundColor: '#F0F0F0', borderRadius: 10, padding: 4, marginBottom: 24 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  tabActive: { backgroundColor: '#00D4FF' },
  tabText: { color: '#666666', fontWeight: '700', fontSize: 13 },
  tabTextActive: { color: '#000000' },
  label: { color: '#666666', fontSize: 12, fontWeight: '600', marginBottom: 8, marginTop: 12, letterSpacing: 0.5 },
  input: { backgroundColor: '#F0F0F0', borderRadius: 12, padding: 14, color: '#1A1A1A', fontSize: 15, borderWidth: 1, borderColor: '#D0D0D0', marginBottom: 12 },
  passRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  eyeBtn: { padding: 14, position: 'absolute', right: 0 },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#000000', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  hint: { flexDirection: 'row', alignItems: 'center', marginTop: 16, padding: 12, backgroundColor: '#F0F0F0', borderRadius: 10 },
  hintText: { color: '#888888', fontSize: 11 },
});