import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getAttendance } from '../../api/api';
import { useAuth } from '../../context/AuthContext';

export default function EngineerDashboard({ navigation }) {
  const { user, signOut } = useAuth();
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const res = await getAttendance({ date: today, limit: 20 });
      setRecords(res.data.data);
    } catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Site Engineer 🏗️</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />} contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.section}>Today's Summary</Text>
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statVal}>{records.filter((r) => r.status === 'present').length}</Text>
            <Text style={styles.statLabel}>Present</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: '#EF4444' }]}>{records.filter((r) => r.status === 'absent').length}</Text>
            <Text style={styles.statLabel}>Absent</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={[styles.statVal, { color: '#F59E0B' }]}>{records.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
        </View>

        <TouchableOpacity style={styles.checkinBtn} onPress={() => navigation.navigate('Attendance', { screen: 'CheckIn' })}>
          <Ionicons name="person-add-outline" size={22} color="#000" />
          <Text style={styles.checkinBtnText}>Mark Attendance</Text>
        </TouchableOpacity>

        <Text style={styles.section}>Today's Records</Text>
        {records.map((r) => (
          <View key={r._id} style={styles.recordCard}>
            <Text style={styles.workerName}>{r.workerName}</Text>
            <Text style={styles.workerId}>{r.workerId}</Text>
            <View style={[styles.badge, { backgroundColor: r.status === 'present' ? '#10B98122' : '#EF444422' }]}>
              <Text style={{ color: r.status === 'present' ? '#10B981' : '#EF4444', fontSize: 11, fontWeight: '700' }}>{r.status?.toUpperCase()}</Text>
            </View>
          </View>
        ))}
        {records.length === 0 && !loading && <Text style={styles.empty}>No attendance marked today</Text>}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  greeting: { color: '#666666', fontSize: 13 },
  userName: { color: '#1A1A1A', fontSize: 20, fontWeight: '800' },
  logoutBtn: { padding: 10, backgroundColor: '#EF444422', borderRadius: 10 },
  section: { color: '#00D4FF', fontSize: 13, fontWeight: '800', letterSpacing: 1, marginTop: 16, marginBottom: 12, textTransform: 'uppercase' },
  statsRow: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  statBox: { flex: 1, backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, alignItems: 'center', borderWidth: 1, borderColor: '#D0D0D0' },
  statVal: { color: '#00D4FF', fontSize: 28, fontWeight: '900' },
  statLabel: { color: '#666666', fontSize: 12, fontWeight: '600', marginTop: 4 },
  checkinBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D4FF', borderRadius: 14, padding: 18, gap: 10, marginBottom: 8 },
  checkinBtnText: { color: '#000', fontWeight: '800', fontSize: 16 },
  recordCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  workerName: { flex: 1, color: '#1A1A1A', fontWeight: '700', fontSize: 14 },
  workerId: { color: '#666666', fontSize: 12, marginRight: 10 },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4 },
  empty: { color: '#888888', textAlign: 'center', marginTop: 40 },
});