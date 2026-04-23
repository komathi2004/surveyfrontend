import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getSurvey } from '../../api/api';

const STATUS_COLORS = { scheduled: '#F59E0B', in_progress: '#3B82F6', completed: '#10B981', dispute: '#EF4444', out_of_scope: '#8B5CF6', work_not_completed: '#F97316' };

export default function SurveyDetailScreen({ route, navigation }) {
  const { survey: init } = route.params;
  const [survey, setSurvey] = useState(init);

  useEffect(() => {
    (async () => {
      try { const res = await getSurvey(init._id); setSurvey(res.data.data); } catch {}
    })();
  }, []);

  const color = STATUS_COLORS[survey.status] || '#6B7280';
  const Row = ({ icon, label, value }) => (
    <View style={styles.row}>
      <Ionicons name={icon} size={15} color="#00D4FF" />
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value || '—'}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>{survey.surveyId}</Text>
        <TouchableOpacity onPress={() => navigation.navigate('ReassignSurvey', { survey })}>
          <Ionicons name="swap-horizontal-outline" size={22} color="#F59E0B" />
        </TouchableOpacity>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={[styles.statusBanner, { backgroundColor: color + '22', borderColor: color }]}>
          <Text style={[styles.statusText, { color }]}>{survey.status?.replace(/_/g, ' ').toUpperCase()}</Text>
          {survey.disposition && <Text style={styles.disposition}>Disposition: {survey.disposition?.replace(/_/g, ' ')}</Text>}
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Customer</Text>
          <Row icon="person-outline" label="Name" value={survey.lead?.customerName} />
          <Row icon="call-outline" label="Contact" value={survey.lead?.customerContact} />
          <Row icon="location-outline" label="Address" value={survey.lead?.address} />
          <Row icon="construct-outline" label="Survey Type" value={survey.lead?.surveyType} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Survey Info</Text>
          <Row icon="person-circle-outline" label="Surveyor" value={survey.assignedSurveyor?.name} />
          <Row icon="calendar-outline" label="Scheduled Date" value={survey.scheduledDate ? new Date(survey.scheduledDate).toLocaleDateString() : '—'} />
          <Row icon="time-outline" label="Scheduled Time" value={survey.scheduledTime} />
          <Row icon="play-outline" label="Started At" value={survey.startedAt ? new Date(survey.startedAt).toLocaleString() : '—'} />
          <Row icon="checkmark-circle-outline" label="Completed At" value={survey.completedAt ? new Date(survey.completedAt).toLocaleString() : '—'} />
        </View>

        {survey.disposition === 'dispute' && (
          <View style={[styles.card, { borderColor: '#EF444444' }]}>
            <Text style={[styles.cardTitle, { color: '#EF4444' }]}>Dispute Details</Text>
            <Row icon="warning-outline" label="Reason" value={survey.disputeReason} />
            <Row icon="document-text-outline" label="Details" value={survey.disputeDetails} />
          </View>
        )}

        {survey.dispositionNotes && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Notes</Text>
            <Text style={styles.notes}>{survey.dispositionNotes}</Text>
          </View>
        )}

        {survey.images?.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Site Images ({survey.images.length})</Text>
            <Text style={styles.imageNote}>Images stored on server</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#00D4FF', fontWeight: '700', fontSize: 16 },
  statusBanner: { borderRadius: 14, padding: 16, marginBottom: 16, borderWidth: 1, alignItems: 'center' },
  statusText: { fontSize: 16, fontWeight: '900', letterSpacing: 1 },
  disposition: { color: '#666666', fontSize: 12, marginTop: 4 },
  card: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 18, borderWidth: 1, borderColor: '#D0D0D0', marginBottom: 16 },
  cardTitle: { color: '#00D4FF', fontSize: 12, fontWeight: '800', letterSpacing: 1, marginBottom: 14, textTransform: 'uppercase' },
  row: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 12 },
  rowLabel: { color: '#666666', fontSize: 11, fontWeight: '600' },
  rowValue: { color: '#1A1A1A', fontSize: 14, marginTop: 2 },
  notes: { color: '#333333', fontSize: 14, lineHeight: 22 },
  imageNote: { color: '#666666', fontSize: 13 },
});