import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSurveys } from '../../api/api';
import SurveyCard from '../../components/SurveyCard';

const STATUSES = ['', 'scheduled', 'in_progress', 'completed'];

export default function MySurveysScreen({ navigation }) {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState('');

  const load = useCallback(async () => {
    try { const res = await getSurveys({ status, limit: 50 }); setSurveys(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  }, [status]);

  useEffect(() => { setLoading(true); load(); }, [status]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}><Text style={styles.title}>My Surveys</Text></View>
      <View style={styles.filterRow}>
        {STATUSES.map((s) => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => setStatus(s)}>
            <Text style={[styles.chipText, status === s && styles.chipTextActive]}>{s || 'All'}</Text>
          </TouchableOpacity>
        ))}
      </View>
      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={surveys} keyExtractor={(i) => i._id}
          renderItem={({ item }) => <SurveyCard survey={item} onPress={() => navigation.navigate('SurveyDetail', { survey: item })} />}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />}
          ListEmptyComponent={<Text style={styles.empty}>No surveys found</Text>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 22, fontWeight: '800' },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 4, gap: 6 },
  chip: { backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#D0D0D0' },
  chipActive: { backgroundColor: '#00D4FF', borderColor: '#00D4FF' },
  chipText: { color: '#666666', fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  chipTextActive: { color: '#000' },
  empty: { color: '#888888', textAlign: 'center', marginTop: 60 },
});