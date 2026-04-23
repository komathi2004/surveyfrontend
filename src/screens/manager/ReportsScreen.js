import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { getSurveyStatusReport, getSurveyorPerformanceReport, getDisputeReport, getOutOfScopeReport, getAttendanceReport, getEngineerActivityReport } from '../../api/api';

const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:5000/api';

const REPORTS = [
  { label: 'Survey Status Report', path: '/survey-status', icon: 'clipboard-outline', color: '#00D4FF' },
  { label: 'Surveyor Performance', path: '/surveyor-performance', icon: 'person-outline', color: '#10B981' },
  { label: 'Dispute Report', path: '/disputes', icon: 'warning-outline', color: '#EF4444' },
  { label: 'Out of Scope Report', path: '/out-of-scope', icon: 'close-circle-outline', color: '#8B5CF6' },
  { label: 'Attendance Report', path: '/attendance', icon: 'people-outline', color: '#F59E0B' },
  { label: 'Engineer Activity', path: '/engineer-activity', icon: 'construct-outline', color: '#F97316' },
];

export default function ReportsScreen() {
  const openReport = async (path, format = 'excel') => {
    const token = await AsyncStorage.getItem('token');
    const url = `${BASE_URL}/reports${path}?format=${format}&token=${token}`;
    try {
      await Linking.openURL(url);
    } catch {
      Alert.alert('Error', 'Cannot open report. Make sure backend is running.');
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}><Text style={styles.title}>Reports</Text></View>
      <ScrollView contentContainerStyle={{ padding: 16 }}>
        <Text style={styles.note}>Tap Excel or PDF to download each report directly.</Text>
        {REPORTS.map((r) => (
          <View key={r.path} style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: r.color + '22' }]}>
              <Ionicons name={r.icon} size={22} color={r.color} />
            </View>
            <Text style={styles.label}>{r.label}</Text>
            <View style={styles.btnRow}>
              <TouchableOpacity style={[styles.btn, { backgroundColor: '#10B98122', borderColor: '#10B981' }]} onPress={() => openReport(r.path, 'excel')}>
                <Text style={[styles.btnText, { color: '#10B981' }]}>Excel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, { backgroundColor: '#EF444422', borderColor: '#EF4444' }]} onPress={() => openReport(r.path, 'pdf')}>
                <Text style={[styles.btnText, { color: '#EF4444' }]}>PDF</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 22, fontWeight: '800' },
  note: { color: '#666666', fontSize: 13, marginBottom: 20 },
  card: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 16, marginBottom: 12, borderWidth: 1, borderColor: '#D0D0D0', flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10 },
  iconBox: { borderRadius: 10, padding: 10 },
  label: { flex: 1, color: '#1A1A1A', fontWeight: '700', fontSize: 14 },
  btnRow: { flexDirection: 'row', gap: 8 },
  btn: { borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1 },
  btnText: { fontSize: 12, fontWeight: '700' },
});