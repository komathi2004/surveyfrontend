import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getAttendance, checkOut } from '../../api/api';

export default function AttendanceListScreen({ navigation }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { const res = await getAttendance({ limit: 50 }); setRecords(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const handleCheckout = async (id) => {
    try {
      await checkOut(id, {});
      load();
      Alert.alert('Success', 'Checked out!');
    } catch (e) { Alert.alert('Error', e.response?.data?.message); }
  };

  const STATUS_COLORS = { present: '#10B981', absent: '#EF4444', half_day: '#F59E0B', on_leave: '#8B5CF6' };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Attendance</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('CheckIn')}>
          <Ionicons name="add" size={22} color="#000" />
        </TouchableOpacity>
      </View>
      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={records} keyExtractor={(i) => i._id} contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />}
          renderItem={({ item }) => {
            const sc = STATUS_COLORS[item.status] || '#6B7280';
            return (
              <View style={styles.card}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.workerName}>{item.workerName}</Text>
                  <Text style={styles.meta}>{item.workerId} • {item.date}</Text>
                  <Text style={styles.site}>{item.siteLocation || 'No site'}</Text>
                </View>
                <View style={{ alignItems: 'flex-end', gap: 8 }}>
                  <View style={[styles.badge, { backgroundColor: sc + '22', borderColor: sc }]}>
                    <Text style={[styles.badgeText, { color: sc }]}>{item.status?.replace('_', ' ').toUpperCase()}</Text>
                  </View>
                  {!item.checkOutTime && (
                    <TouchableOpacity style={styles.coBtn} onPress={() => handleCheckout(item._id)}>
                      <Text style={styles.coBtnText}>Check Out</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            );
          }}
          ListEmptyComponent={<Text style={styles.empty}>No attendance records</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 22, fontWeight: '800' },
  addBtn: { backgroundColor: '#00D4FF', borderRadius: 10, padding: 8 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  workerName: { color: '#1A1A1A', fontWeight: '700', fontSize: 15 },
  meta: { color: '#666666', fontSize: 12, marginTop: 2 },
  site: { color: '#666666', fontSize: 12, marginTop: 2 },
  badge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1 },
  badgeText: { fontSize: 9, fontWeight: '800' },
  coBtn: { backgroundColor: '#F59E0B22', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 5, borderWidth: 1, borderColor: '#F59E0B' },
  coBtnText: { color: '#F59E0B', fontSize: 11, fontWeight: '700' },
  empty: { color: '#888888', textAlign: 'center', marginTop: 60 },
});