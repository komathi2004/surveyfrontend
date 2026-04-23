import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getSurvey } from '../../api/api';

export default function SurveyorDetailScreen({ route, navigation }) {
  const { survey: init } = route.params;
  const [survey, setSurvey] = useState(init);

  useEffect(() => {
    (async () => {
      try { const res = await getSurvey(init._id); setSurvey(res.data.data); } catch {}
    })();
  }, []);

  const canStart = survey.status === 'scheduled';
  const canSubmit = survey.status === 'in_progress';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>{survey.surveyId}</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.infoCard}>
          <Text style={styles.customerName}>{survey.lead?.customerName}</Text>
          <Text style={styles.address}>{survey.lead?.address}</Text>
          <Text style={styles.contact}>{survey.lead?.customerContact}</Text>
          <View style={styles.dateRow}>
            <Ionicons name="calendar-outline" size={14} color="#6B7280" />
            <Text style={styles.dateText}> {survey.scheduledDate ? new Date(survey.scheduledDate).toLocaleDateString() : '—'}  {survey.scheduledTime || ''}</Text>
          </View>
        </View>

        <View style={[styles.statusCard, { borderColor: survey.status === 'completed' ? '#10B981' : survey.status === 'in_progress' ? '#3B82F6' : '#F59E0B' }]}>
          <Text style={styles.statusLabel}>Status</Text>
          <Text style={styles.statusVal}>{survey.status?.replace(/_/g, ' ').toUpperCase()}</Text>
        </View>

        {canStart && (
          <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('StartSurvey', { survey })}>
            <Ionicons name="play-circle" size={22} color="#000" />
            <Text style={styles.startBtnText}>Start Survey</Text>
          </TouchableOpacity>
        )}

        {canSubmit && (
          <TouchableOpacity style={[styles.startBtn, { backgroundColor: '#10B981' }]} onPress={() => navigation.navigate('SubmitSurvey', { survey })}>
            <Ionicons name="checkmark-circle" size={22} color="#000" />
            <Text style={styles.startBtnText}>Submit Disposition</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#00D4FF', fontWeight: '700', fontSize: 16 },
  infoCard: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#D0D0D0', marginBottom: 16 },
  customerName: { color: '#1A1A1A', fontSize: 20, fontWeight: '800', marginBottom: 6 },
  address: { color: '#666666', fontSize: 13, marginBottom: 4 },
  contact: { color: '#00D4FF', fontSize: 13, fontWeight: '600', marginBottom: 8 },
  dateRow: { flexDirection: 'row', alignItems: 'center' },
  dateText: { color: '#666666', fontSize: 12 },
  statusCard: { borderRadius: 14, padding: 16, borderWidth: 2, backgroundColor: '#F5F5F5', marginBottom: 20, alignItems: 'center' },
  statusLabel: { color: '#666666', fontSize: 11, fontWeight: '600', marginBottom: 4 },
  statusVal: { color: '#1A1A1A', fontSize: 18, fontWeight: '900' },
  startBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D4FF', borderRadius: 14, padding: 18, gap: 10, marginBottom: 12 },
  startBtnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});