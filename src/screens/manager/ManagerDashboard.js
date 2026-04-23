import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, ScrollView, StyleSheet, RefreshControl, TouchableOpacity, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getManagerDashboard } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';

export default function ManagerDashboard() {
  const { user, signOut } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await getManagerDashboard();
      setData(res.data.data);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  }, []);

  useEffect(() => { load(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Good day, 👋</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#00D4FF" /> : (
        <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>

          <Text style={styles.section}>Leads Overview</Text>
          <View style={styles.row}>
            <StatCard label="Total" value={data?.leads?.total} icon="layers-outline" color="#00D4FF" />
            <StatCard label="New" value={data?.leads?.new} icon="add-circle-outline" color="#3B82F6" />
            <StatCard label="Assigned" value={data?.leads?.assigned} icon="person-add-outline" color="#F59E0B" />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <StatCard label="Completed" value={data?.leads?.completed} icon="checkmark-circle-outline" color="#10B981" />
            <StatCard label="Dispute" value={data?.leads?.dispute} icon="warning-outline" color="#EF4444" />
            <StatCard label="Out of Scope" value={data?.leads?.outOfScope} icon="close-circle-outline" color="#8B5CF6" />
          </View>

          <Text style={styles.section}>Surveys Overview</Text>
          <View style={styles.row}>
            <StatCard label="Total" value={data?.surveys?.total} icon="clipboard-outline" color="#00D4FF" />
            <StatCard label="Scheduled" value={data?.surveys?.scheduled} icon="calendar-outline" color="#F59E0B" />
            <StatCard label="In Progress" value={data?.surveys?.inProgress} icon="hourglass-outline" color="#3B82F6" />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <StatCard label="Completed" value={data?.surveys?.completed} icon="checkmark-done-outline" color="#10B981" />
            <StatCard label="Dispute" value={data?.surveys?.dispute} icon="alert-circle-outline" color="#EF4444" />
            <StatCard label="Completion %" value={data?.surveys?.completionRate} icon="stats-chart-outline" color="#8B5CF6" />
          </View>

          <Text style={styles.section}>Workforce</Text>
          <View style={styles.row}>
            <StatCard label="Total Surveyors" value={data?.workforce?.totalSurveyors} icon="people-outline" color="#00D4FF" />
            <StatCard label="Active" value={data?.workforce?.activeSurveyors} icon="pulse-outline" color="#10B981" />
          </View>

          {data?.surveyorProductivity?.length > 0 && (
            <>
              <Text style={styles.section}>Top Surveyors</Text>
              {data.surveyorProductivity.map((s, i) => (
                <View key={i} style={styles.prodRow}>
                  <View style={styles.rankBadge}><Text style={styles.rankText}>#{i + 1}</Text></View>
                  <Text style={styles.prodName}>{s.name}</Text>
                  <Text style={styles.prodCount}>{s.completedCount} completed</Text>
                </View>
              ))}
            </>
          )}

          {data?.dailyActivity?.length > 0 && (
            <>
              <Text style={styles.section}>Daily Activity (Last 7 Days)</Text>
              {data.dailyActivity.map((d, i) => (
                <View key={i} style={styles.actRow}>
                  <Text style={styles.actDate}>{d._id}</Text>
                  <View style={[styles.actBar, { width: Math.max(d.count * 12, 20) }]} />
                  <Text style={styles.actCount}>{d.count}</Text>
                </View>
              ))}
            </>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  topBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  greeting: { color: '#666666', fontSize: 13 },
  userName: { color: '#1A1A1A', fontSize: 20, fontWeight: '800' },
  logoutBtn: { padding: 10, backgroundColor: '#EF444422', borderRadius: 10 },
  section: { color: '#00D4FF', fontSize: 13, fontWeight: '800', letterSpacing: 1, marginTop: 20, marginBottom: 12, textTransform: 'uppercase' },
  row: { flexDirection: 'row' },
  prodRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  rankBadge: { backgroundColor: '#0066CC22', borderRadius: 8, width: 32, height: 32, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  rankText: { color: '#00D4FF', fontWeight: '800', fontSize: 12 },
  prodName: { flex: 1, color: '#1A1A1A', fontWeight: '600', fontSize: 14 },
  prodCount: { color: '#10B981', fontWeight: '700', fontSize: 13 },
  actRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  actDate: { color: '#666666', fontSize: 11, width: 90 },
  actBar: { height: 10, backgroundColor: '#00D4FF', borderRadius: 5, marginHorizontal: 8 },
  actCount: { color: '#1A1A1A', fontWeight: '700', fontSize: 13 },
});