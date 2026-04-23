import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, ActivityIndicator, RefreshControl, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getSurveys } from '../../api/api';
import SurveyCard from '../../components/SurveyCard';

export default function StakeholderSurveysScreen() {
  const [surveys, setSurveys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { const res = await getSurveys({ limit: 50 }); setSurveys(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}><Text style={styles.title}>All Surveys</Text></View>
      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={surveys} keyExtractor={(i) => i._id}
          renderItem={({ item }) => <SurveyCard survey={item} onPress={() => {}} />}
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
  empty: { color: '#888888', textAlign: 'center', marginTop: 60 },
});