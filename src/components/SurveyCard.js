import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const STATUS_COLORS = {
  scheduled: '#F59E0B', in_progress: '#3B82F6', completed: '#10B981',
  dispute: '#EF4444', out_of_scope: '#8B5CF6', work_not_completed: '#F97316', cancelled: '#6B7280',
};

export default function SurveyCard({ survey, onPress }) {
  const color = STATUS_COLORS[survey.status] || '#6B7280';
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.id}>{survey.surveyId}</Text>
        <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color }]}>
          <Text style={[styles.badgeText, { color }]}>{survey.status?.replace(/_/g, ' ').toUpperCase()}</Text>
        </View>
      </View>
      <Text style={styles.name}>{survey.lead?.customerName || 'N/A'}</Text>
      <Text style={styles.address} numberOfLines={1}>{survey.lead?.address || ''}</Text>
      <View style={styles.footer}>
        <Ionicons name="person-outline" size={12} color="#6B7280" />
        <Text style={styles.meta}>{survey.assignedSurveyor?.name || 'Unassigned'}</Text>
        <Ionicons name="calendar-outline" size={12} color="#6B7280" style={{ marginLeft: 10 }} />
        <Text style={styles.meta}>{survey.scheduledDate ? new Date(survey.scheduledDate).toLocaleDateString() : '—'}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  id: { color: '#00D4FF', fontSize: 12, fontWeight: '700' },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1 },
  badgeText: { fontSize: 9, fontWeight: '800' },
  name: { color: '#1A1A1A', fontSize: 15, fontWeight: '700', marginBottom: 2 },
  address: { color: '#666666', fontSize: 12, marginBottom: 8 },
  footer: { flexDirection: 'row', alignItems: 'center' },
  meta: { color: '#666666', fontSize: 11, marginLeft: 4 },
});