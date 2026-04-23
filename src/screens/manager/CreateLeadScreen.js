import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createLead } from '../../api/api';

const PRIORITIES = ['low', 'medium', 'high', 'urgent'];
const SURVEY_TYPES = ['Structural', 'Electrical', 'Plumbing', 'Civil', 'Other'];

export default function CreateLeadScreen({ navigation }) {
  const [form, setForm] = useState({ customerName: '', customerContact: '', customerEmail: '', address: '', surveyType: 'Structural', priority: 'medium', notes: '' });
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = async () => {
    if (!form.customerName || !form.customerContact || !form.address) return Alert.alert('Error', 'Name, contact and address are required');
    setLoading(true);
    try {
      await createLead(form);
      Alert.alert('Success', 'Lead created!');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed');
    }
    setLoading(false);
  };

  const Field = ({ label, field, keyboardType, multiline }) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={[styles.input, multiline && { height: 80, textAlignVertical: 'top' }]}
        placeholder={label} placeholderTextColor="#4A5568"
        value={form[field]} onChangeText={(v) => set(field, v)}
        keyboardType={keyboardType} multiline={multiline}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Create Lead</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Field label="Customer Name *" field="customerName" />
        <Field label="Contact Number *" field="customerContact" keyboardType="phone-pad" />
        <Field label="Email" field="customerEmail" keyboardType="email-address" />
        <Field label="Address *" field="address" multiline />

        <Text style={styles.label}>Survey Type</Text>
        <View style={styles.chipRow}>
          {SURVEY_TYPES.map((t) => (
            <TouchableOpacity key={t} style={[styles.chip, form.surveyType === t && styles.chipActive]} onPress={() => set('surveyType', t)}>
              <Text style={[styles.chipText, form.surveyType === t && styles.chipTextActive]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Priority</Text>
        <View style={styles.chipRow}>
          {PRIORITIES.map((p) => (
            <TouchableOpacity key={p} style={[styles.chip, form.priority === p && styles.chipActive]} onPress={() => set('priority', p)}>
              <Text style={[styles.chipText, form.priority === p && styles.chipTextActive]}>{p}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Field label="Notes" field="notes" multiline />

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Create Lead</Text>}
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
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: { backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  chipActive: { backgroundColor: '#00D4FF', borderColor: '#00D4FF' },
  chipText: { color: '#666666', fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  chipTextActive: { color: '#000' },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});