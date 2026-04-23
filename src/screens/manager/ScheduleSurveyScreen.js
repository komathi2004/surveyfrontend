import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { scheduleSurvey, getAllUsers, getLeads } from '../../api/api';

export default function ScheduleSurveyScreen({ route, navigation }) {
  const { lead: initialLead } = route.params || {};
  const [leads, setLeads] = useState([]);
  const [surveyors, setSurveyors] = useState([]);
  const [selectedLead, setSelectedLead] = useState(initialLead || null);
  const [selectedSurveyor, setSelectedSurveyor] = useState(null);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(initialLead ? 2 : 1);

  useEffect(() => {
    (async () => {
      const [lr, sr] = await Promise.all([getLeads({ status: 'new', limit: 50 }), getAllUsers({ role: 'surveyor', isActive: true })]);
      setLeads(lr.data.data);
      setSurveyors(sr.data.data);
    })();
  }, []);

  const handleSubmit = async () => {
    if (!selectedLead || !selectedSurveyor || !date) return Alert.alert('Error', 'Fill all required fields');
    setLoading(true);
    try {
      await scheduleSurvey({ leadId: selectedLead._id, surveyorId: selectedSurveyor._id, scheduledDate: date, scheduledTime: time });
      Alert.alert('Success', 'Survey scheduled!');
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Schedule Survey</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        {!initialLead && (
          <>
            <Text style={styles.sectionLabel}>Select Lead</Text>
            {leads.map((l) => (
              <TouchableOpacity key={l._id} style={[styles.selectCard, selectedLead?._id === l._id && styles.selectCardActive]} onPress={() => setSelectedLead(l)}>
                <Text style={styles.selectName}>{l.customerName}</Text>
                <Text style={styles.selectSub}>{l.leadId} • {l.address}</Text>
              </TouchableOpacity>
            ))}
          </>
        )}

        {selectedLead && (
          <View style={styles.selectedBox}>
            <Ionicons name="checkmark-circle" size={16} color="#10B981" />
            <Text style={styles.selectedText}> Lead: {selectedLead.customerName}</Text>
          </View>
        )}

        <Text style={styles.sectionLabel}>Select Surveyor</Text>
        {surveyors.map((s) => (
          <TouchableOpacity key={s._id} style={[styles.selectCard, selectedSurveyor?._id === s._id && styles.selectCardActive]} onPress={() => setSelectedSurveyor(s)}>
            <Text style={styles.selectName}>{s.name}</Text>
            <Text style={styles.selectSub}>{s.mobile} • {s.employeeId}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.sectionLabel}>Date (YYYY-MM-DD)</Text>
        <TextInput style={styles.input} placeholder="e.g. 2026-05-10" placeholderTextColor="#4A5568" value={date} onChangeText={setDate} />

        <Text style={styles.sectionLabel}>Time (Optional)</Text>
        <TextInput style={styles.input} placeholder="e.g. 10:00 AM" placeholderTextColor="#4A5568" value={time} onChangeText={setTime} />

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Schedule Survey</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  sectionLabel: { color: '#00D4FF', fontSize: 12, fontWeight: '800', letterSpacing: 1, marginTop: 20, marginBottom: 10, textTransform: 'uppercase' },
  selectCard: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  selectCardActive: { borderColor: '#00D4FF', backgroundColor: '#0066CC11' },
  selectName: { color: '#1A1A1A', fontWeight: '700', fontSize: 14 },
  selectSub: { color: '#666666', fontSize: 12, marginTop: 2 },
  selectedBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#10B98122', borderRadius: 10, padding: 12, marginBottom: 8 },
  selectedText: { color: '#10B981', fontWeight: '600', fontSize: 13 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, color: '#1A1A1A', fontSize: 15, borderWidth: 1, borderColor: '#D0D0D0', marginBottom: 8 },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 16 },
  btnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});