import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createUser } from '../../api/api';

const ROLES = ['surveyor', 'site_engineer', 'stakeholder', 'manager'];

export default function CreateUserScreen({ navigation }) {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '', role: 'surveyor', employeeId: '' });
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.name || !form.role || !form.password) return Alert.alert('Error', 'Name, role and password are required');
    setLoading(true);
    try {
      await createUser(form);
      Alert.alert('Success', 'User created!');
      navigation.goBack();
    } catch (e) { Alert.alert('Error', e.response?.data?.message || 'Failed'); }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Create User</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {[['Name *', 'name'], ['Email', 'email', 'email-address'], ['Mobile', 'mobile', 'phone-pad'], ['Employee ID', 'employeeId'], ['Password *', 'password']].map(([label, field, kb]) => (
          <View key={field} style={{ marginBottom: 16 }}>
            <Text style={styles.label}>{label}</Text>
            <TextInput style={styles.input} placeholder={label} placeholderTextColor="#4A5568"
              value={form[field]} onChangeText={(v) => set(field, v)} keyboardType={kb || 'default'}
              secureTextEntry={field === 'password'} autoCapitalize="none" />
          </View>
        ))}
        <Text style={styles.label}>Role</Text>
        <View style={styles.chipRow}>
          {ROLES.map((r) => (
            <TouchableOpacity key={r} style={[styles.chip, form.role === r && styles.chipActive]} onPress={() => set('role', r)}>
              <Text style={[styles.chipText, form.role === r && styles.chipTextActive]}>{r.replace('_', ' ')}</Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Create User</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  label: { color: '#666666', fontSize: 12, fontWeight: '600', marginBottom: 8, letterSpacing: 0.5 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, color: '#1A1A1A', fontSize: 15, borderWidth: 1, borderColor: '#D0D0D0' },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 24 },
  chip: { backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  chipActive: { backgroundColor: '#00D4FF', borderColor: '#00D4FF' },
  chipText: { color: '#666666', fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  chipTextActive: { color: '#000' },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center' },
  btnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});