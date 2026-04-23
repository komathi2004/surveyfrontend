import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getSurveys } from '../../api/api';
import SurveyCard from '../../components/SurveyCard';

const STATUSES = ['', 'scheduled', 'in_progress', 'completed', 'dispute', 'out_of_scope'];

export default function SurveysScreen({ navigation }) {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [status, setStatus] = useState('');

  const load = useCallback(async () => {
    try {
      const res = await getSurveys({ status, limit: 50 });
      setSurveys(res.data.data);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  }, [status]);

  useEffect(() => { setLoading(true); load(); }, [status]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Surveys</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('ScheduleSurvey', {})}>
          <Ionicons name="add" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.filterRow}>
        {STATUSES.map((s) => (
          <TouchableOpacity key={s} style={[styles.chip, status === s && styles.chipActive]} onPress={() => setStatus(s)}>
            <Text style={[styles.chipText, status === s && styles.chipTextActive]}>{s || 'All'}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList
          data={surveys}
          keyExtractor={(i) => i._id}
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
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 22, fontWeight: '800' },
  addBtn: { backgroundColor: '#00D4FF', borderRadius: 10, padding: 8 },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 4, flexWrap: 'wrap', gap: 6 },
  chip: { backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#D0D0D0' },
  chipActive: { backgroundColor: '#00D4FF', borderColor: '#00D4FF' },
  chipText: { color: '#666666', fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  chipTextActive: { color: '#000' },
  empty: { color: '#888888', textAlign: 'center', marginTop: 60, fontSize: 15 },
});