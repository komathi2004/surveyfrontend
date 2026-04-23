import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getStakeholderDashboard } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';

export default function StakeholderDashboard() {
  const { user, signOut } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { const res = await getStakeholderDashboard(); setData(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Stakeholder 📊</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#00D4FF" /> : (
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
          <Text style={styles.section}>Overview</Text>
          <View style={styles.row}>
            <StatCard label="Total Leads" value={data?.totalLeads} icon="layers-outline" color="#00D4FF" />
            <StatCard label="Total Surveys" value={data?.totalSurveys} icon="clipboard-outline" color="#3B82F6" />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <StatCard label="Completed" value={data?.completedSurveys} icon="checkmark-circle-outline" color="#10B981" />
            <StatCard label="Completion %" value={data?.completionRate} icon="stats-chart-outline" color="#8B5CF6" />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <StatCard label="Disputes" value={data?.disputeCount} icon="warning-outline" color="#EF4444" />
            <StatCard label="Out of Scope" value={data?.outOfScopeCount} icon="close-circle-outline" color="#F97316" />
          </View>

          {data?.monthlyTrend?.length > 0 && (
            <>
              <Text style={styles.section}>Monthly Trend</Text>
              {data.monthlyTrend.map((m) => (
                <View key={m._id} style={styles.trendRow}>
                  <Text style={styles.trendMonth}>{m._id}</Text>
                  <View style={styles.trendBars}>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <View style={[styles.bar, { width: Math.max(m.total * 4, 10), backgroundColor: '#3B82F6' }]} />
                      <Text style={styles.barLabel}>{m.total} total</Text>
                    </View>
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                      <View style={[styles.bar, { width: Math.max(m.completed * 4, 10), backgroundColor: '#10B981' }]} />
                      <Text style={styles.barLabel}>{m.completed} done</Text>
                    </View>
                  </View>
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
  trendRow: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, marginBottom: 8, borderWidth: 1, borderColor: '#D0D0D0' },
  trendMonth: { color: '#666666', fontSize: 12, fontWeight: '700', marginBottom: 8 },
  trendBars: { gap: 6 },
  bar: { height: 8, borderRadius: 4 },
  barLabel: { color: '#666666', fontSize: 11 },
});