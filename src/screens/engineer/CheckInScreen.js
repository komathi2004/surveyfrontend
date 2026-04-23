import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { checkIn } from '../../api/api';

export default function CheckInScreen({ navigation }) {
  const [form, setForm] = useState({ workerName: '', workerId: '', siteLocation: '' });
  const [loading, setLoading] = useState(false);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleCheckIn = async () => {
    if (!form.workerName || !form.workerId) return Alert.alert('Error', 'Worker name and ID are required');
    setLoading(true);

    let lat, lon, address;
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
        lat = loc.coords.latitude; lon = loc.coords.longitude;
        const [geo] = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lon });
        address = `${geo.street || ''}, ${geo.city || ''}`.trim();
      }
    } catch {}

    try {
      await checkIn({ ...form, latitude: lat, longitude: lon, address });
      Alert.alert('Success', `${form.workerName} checked in!`);
      navigation.goBack();
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Check-in failed');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Mark Attendance</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 24 }}>
        {[['Worker Name *', 'workerName'], ['Worker ID *', 'workerId'], ['Site Location', 'siteLocation']].map(([label, field]) => (
          <View key={field} style={{ marginBottom: 16 }}>
            <Text style={styles.label}>{label}</Text>
            <TextInput style={styles.input} placeholder={label} placeholderTextColor="#4A5568" value={form[field]} onChangeText={(v) => set(field, v)} />
          </View>
        ))}
        <View style={styles.geoNote}>
          <Ionicons name="location-outline" size={18} color="#00D4FF" />
          <Text style={styles.geoNoteText}>  GPS location will be auto-captured on check-in</Text>
        </View>
        <TouchableOpacity style={styles.btn} onPress={handleCheckIn} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : (
            <><Ionicons name="checkmark-circle" size={22} color="#000" /><Text style={styles.btnText}>  Check In</Text></>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  label: { color: '#666666', fontSize: 12, fontWeight: '600', marginBottom: 8, letterSpacing: 0.5 },
  input: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, color: '#1A1A1A', fontSize: 15, borderWidth: 1, borderColor: '#D0D0D0' },
  geoNote: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#00D4FF11', borderRadius: 10, padding: 14, marginBottom: 24 },
  geoNoteText: { color: '#00D4FF', fontSize: 13 },
  btn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: '#00D4FF', borderRadius: 14, padding: 18 },
  btnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});