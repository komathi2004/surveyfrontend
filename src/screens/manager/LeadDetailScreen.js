import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getLead, deleteLead } from '../../api/api';

export default function LeadDetailScreen({ route, navigation }) {
  const { lead: initialLead } = route.params;
  const [lead, setLead] = useState(initialLead);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await getLead(initialLead._id);
        setLead(res.data.data);
      } catch {}
    })();
  }, []);

  const handleDelete = () => {
    Alert.alert('Delete Lead', 'Are you sure?', [
      { text: 'Cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => {
        try { await deleteLead(lead._id); navigation.goBack(); }
        catch (e) { Alert.alert('Error', e.response?.data?.message); }
      }},
    ]);
  };

  const Row = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={16} color="#00D4FF" />
      <View style={{ marginLeft: 10, flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value || '—'}</Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#00D4FF" />
        </TouchableOpacity>
        <Text style={styles.title}>{lead.leadId}</Text>
        <TouchableOpacity onPress={handleDelete}>
          <Ionicons name="trash-outline" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <View style={styles.nameBox}>
          <Text style={styles.customerName}>{lead.customerName}</Text>
          <View style={styles.row}>
            <View style={[styles.badge, { backgroundColor: '#3B82F633' }]}><Text style={[styles.badgeText, { color: '#3B82F6' }]}>{lead.status?.toUpperCase()}</Text></View>
            <View style={[styles.badge, { backgroundColor: '#F59E0B33' }]}><Text style={[styles.badgeText, { color: '#F59E0B' }]}>{lead.priority?.toUpperCase()}</Text></View>
          </View>
        </View>

        <View style={styles.card}>
          <Row icon="person-outline" label="Contact" value={lead.customerContact} />
          <Row icon="mail-outline" label="Email" value={lead.customerEmail} />
          <Row icon="location-outline" label="Address" value={lead.address} />
          <Row icon="construct-outline" label="Survey Type" value={lead.surveyType} />
          <Row icon="person-circle-outline" label="Assigned To" value={lead.assignedSurveyor?.name} />
          <Row icon="document-text-outline" label="Notes" value={lead.notes} />
        </View>

        <TouchableOpacity style={styles.assignBtn} onPress={() => navigation.navigate('AssignLead', { lead })}>
          <Ionicons name="person-add-outline" size={18} color="#000" />
          <Text style={styles.assignBtnText}>Assign Surveyor</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.scheduleBtn} onPress={() => navigation.navigate('ScheduleSurvey', { lead })}>
          <Ionicons name="calendar-outline" size={18} color="#00D4FF" />
          <Text style={styles.scheduleBtnText}>Schedule Survey</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#00D4FF', fontWeight: '700', fontSize: 16 },
  nameBox: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 20, marginBottom: 16, borderWidth: 1, borderColor: '#D0D0D0' },
  customerName: { color: '#1A1A1A', fontSize: 22, fontWeight: '800', marginBottom: 10 },
  row: { flexDirection: 'row', gap: 8 },
  badge: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  badgeText: { fontSize: 10, fontWeight: '800' },
  card: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 20, borderWidth: 1, borderColor: '#D0D0D0', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: 14 },
  infoLabel: { color: '#666666', fontSize: 11, fontWeight: '600' },
  infoValue: { color: '#1A1A1A', fontSize: 14, fontWeight: '500', marginTop: 2 },
  assignBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, gap: 8, marginBottom: 10 },
  assignBtnText: { color: '#000', fontWeight: '800', fontSize: 15 },
  scheduleBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#0066CC22', borderRadius: 14, padding: 16, gap: 8, borderWidth: 1, borderColor: '#00D4FF' },
  scheduleBtnText: { color: '#00D4FF', fontWeight: '800', fontSize: 15 },
});