import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getAllUsers, reassignSurvey } from '../../api/api';

export default function ReassignSurveyScreen({ route, navigation }) {
  const { survey } = route.params;
  const [surveyors, setSurveyors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [assigning, setAssigning] = useState(null);

  useEffect(() => {
    (async () => {
      try { const res = await getAllUsers({ role: 'surveyor', isActive: true }); setSurveyors(res.data.data); }
      catch {}
      setLoading(false);
    })();
  }, []);

  const handle = async (surveyorId) => {
    setAssigning(surveyorId);
    try {
      await reassignSurvey(survey._id, surveyorId);
      Alert.alert('Success', 'Survey reassigned');
      navigation.goBack();
    } catch (e) { Alert.alert('Error', e.response?.data?.message); }
    setAssigning(null);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Reassign Survey</Text>
        <View style={{ width: 24 }} />
      </View>
      <Text style={styles.sub}>{survey.surveyId} — select new surveyor</Text>
      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={surveyors} keyExtractor={(i) => i._id} contentContainerStyle={{ padding: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity style={[styles.card, survey.assignedSurveyor?._id === item._id && { opacity: 0.4 }]}
              onPress={() => handle(item._id)} disabled={assigning === item._id || survey.assignedSurveyor?._id === item._id}>
              <View style={styles.avatar}><Text style={styles.avatarText}>{item.name?.charAt(0)}</Text></View>
              <View style={{ flex: 1 }}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.meta}>{item.mobile}</Text>
              </View>
              {survey.assignedSurveyor?._id === item._id && <Text style={styles.current}>Current</Text>}
              {assigning === item._id && <ActivityIndicator size="small" color="#00D4FF" />}
            </TouchableOpacity>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  sub: { color: '#666666', fontSize: 13, paddingHorizontal: 20, marginBottom: 16 },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  avatar: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0066CC22', justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { color: '#00D4FF', fontWeight: '800', fontSize: 18 },
  name: { color: '#1A1A1A', fontWeight: '700', fontSize: 15 },
  meta: { color: '#666666', fontSize: 12, marginTop: 2 },
  current: { color: '#F59E0B', fontSize: 11, fontWeight: '700' },
});