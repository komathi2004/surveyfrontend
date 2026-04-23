import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const PRIORITY_COLORS = { low: '#10B981', medium: '#F59E0B', high: '#F97316', urgent: '#EF4444' };
const STATUS_COLORS = { new: '#3B82F6', assigned: '#F59E0B', in_progress: '#8B5CF6', completed: '#10B981', dispute: '#EF4444', out_of_scope: '#6B7280' };

export default function LeadCard({ lead, onPress }) {
  const pc = PRIORITY_COLORS[lead.priority] || '#6B7280';
  const sc = STATUS_COLORS[lead.status] || '#6B7280';
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.8}>
      <View style={styles.header}>
        <Text style={styles.id}>{lead.leadId}</Text>
        <View style={{ flexDirection: 'row', gap: 6 }}>
          <View style={[styles.badge, { backgroundColor: pc + '22', borderColor: pc }]}><Text style={[styles.badgeText, { color: pc }]}>{lead.priority?.toUpperCase()}</Text></View>
          <View style={[styles.badge, { backgroundColor: sc + '22', borderColor: sc }]}><Text style={[styles.badgeText, { color: sc }]}>{lead.status?.toUpperCase()}</Text></View>
        </View>
      </View>
      <Text style={styles.name}>{lead.customerName}</Text>
      <Text style={styles.contact}>{lead.customerContact}</Text>
      <Text style={styles.address} numberOfLines={1}>{lead.address}</Text>
      {lead.surveyType ? <Text style={styles.type}>{lead.surveyType}</Text> : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  id: { color: '#00D4FF', fontSize: 12, fontWeight: '700' },
  badge: { borderRadius: 6, paddingHorizontal: 7, paddingVertical: 3, borderWidth: 1 },
  badgeText: { fontSize: 9, fontWeight: '800' },
  name: { color: '#1A1A1A', fontSize: 15, fontWeight: '700', marginBottom: 2 },
  contact: { color: '#666666', fontSize: 12, marginBottom: 2 },
  address: { color: '#666666', fontSize: 12, marginBottom: 4 },
  type: { color: '#00D4FF', fontSize: 11, fontWeight: '600' },
});