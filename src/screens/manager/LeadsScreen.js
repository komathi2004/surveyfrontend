import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, TextInput, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getLeads } from '../../api/api';
import LeadCard from '../../components/LeadCard';

const STATUSES = ['', 'new', 'assigned', 'in_progress', 'completed', 'dispute', 'out_of_scope'];

export default function LeadsScreen({ navigation }) {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);

  const load = useCallback(async (reset = false) => {
    const p = reset ? 1 : page;
    try {
      const res = await getLeads({ search, status, page: p, limit: 20 });
      const d = res.data;
      if (reset) { setLeads(d.data); setPage(2); }
      else { setLeads((prev) => [...prev, ...d.data]); setPage(p + 1); }
      setHasMore(p < d.pages);
    } catch {}
    setLoading(false);
    setRefreshing(false);
  }, [search, status, page]);

  useEffect(() => { setLoading(true); load(true); }, [search, status]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Leads</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('CreateLead')}>
          <Ionicons name="add" size={22} color="#000" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchRow}>
        <Ionicons name="search-outline" size={18} color="#6B7280" style={{ marginRight: 8 }} />
        <TextInput style={styles.searchInput} placeholder="Search leads..." placeholderTextColor="#4A5568" value={search} onChangeText={setSearch} />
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
          data={leads}
          keyExtractor={(i) => i._id}
          renderItem={({ item }) => <LeadCard lead={item} onPress={() => navigation.navigate('LeadDetail', { lead: item })} />}
          contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(true); }} tintColor="#00D4FF" />}
          onEndReached={() => { if (hasMore && !loading) load(); }}
          onEndReachedThreshold={0.4}
          ListEmptyComponent={<Text style={styles.empty}>No leads found</Text>}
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
  searchRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 12, marginHorizontal: 16, paddingHorizontal: 14, marginBottom: 12, borderWidth: 1, borderColor: '#D0D0D0' },
  searchInput: { flex: 1, color: '#1A1A1A', paddingVertical: 12, fontSize: 14 },
  filterRow: { flexDirection: 'row', paddingHorizontal: 12, marginBottom: 4, flexWrap: 'wrap', gap: 6 },
  chip: { backgroundColor: '#F5F5F5', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 6, borderWidth: 1, borderColor: '#D0D0D0' },
  chipActive: { backgroundColor: '#00D4FF', borderColor: '#00D4FF' },
  chipText: { color: '#666666', fontSize: 11, fontWeight: '600', textTransform: 'capitalize' },
  chipTextActive: { color: '#000' },
  empty: { color: '#888888', textAlign: 'center', marginTop: 60, fontSize: 15 },
});