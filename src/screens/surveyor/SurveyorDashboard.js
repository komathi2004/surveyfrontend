import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getSurveyorDashboard } from '../../api/api';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/StatCard';
import SurveyCard from '../../components/SurveyCard';

export default function SurveyorDashboard({ navigation }) {
  const { user, signOut } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { const res = await getSurveyorDashboard(); setData(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.topBar}>
        <View>
          <Text style={styles.greeting}>Surveyor 👷</Text>
          <Text style={styles.userName}>{user?.name}</Text>
        </View>
        <TouchableOpacity onPress={signOut} style={styles.logoutBtn}>
          <Ionicons name="log-out-outline" size={22} color="#EF4444" />
        </TouchableOpacity>
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 60 }} size="large" color="#00D4FF" /> : (
        <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />} contentContainerStyle={{ padding: 16, paddingBottom: 32 }}>
          <Text style={styles.section}>My Stats</Text>
          <View style={styles.row}>
            <StatCard label="Total" value={data?.total} icon="clipboard-outline" color="#00D4FF" />
            <StatCard label="Completed" value={data?.completed} icon="checkmark-circle-outline" color="#10B981" />
            <StatCard label="Pending" value={data?.pending} icon="hourglass-outline" color="#F59E0B" />
          </View>
          <View style={[styles.row, { marginTop: 8 }]}>
            <StatCard label="In Progress" value={data?.inProgress} icon="sync-outline" color="#3B82F6" />
            <StatCard label="Dispute" value={data?.dispute} icon="warning-outline" color="#EF4444" />
            <StatCard label="Out of Scope" value={data?.outOfScope} icon="close-circle-outline" color="#8B5CF6" />
          </View>

          {data?.recentSurveys?.length > 0 && (
            <>
              <Text style={styles.section}>Recent Surveys</Text>
              {data.recentSurveys.map((s) => (
                <SurveyCard key={s._id} survey={s} onPress={() => navigation.navigate('My Surveys', { screen: 'SurveyDetail', params: { survey: s } })} />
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
});