import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Location from 'expo-location';
import { startSurvey } from '../../api/api';

export default function StartSurveyScreen({ route, navigation }) {
  const { survey } = route.params;
  const [loading, setLoading] = useState(false);
  const [geoStatus, setGeoStatus] = useState('idle');

  const handleStart = async () => {
    setLoading(true);
    let lat, lon;
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        setGeoStatus('capturing');
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
        lat = loc.coords.latitude;
        lon = loc.coords.longitude;
        setGeoStatus('captured');
      }
    } catch {}

    try {
      await startSurvey(survey._id, { latitude: lat, longitude: lon });
      Alert.alert('Survey Started!', 'Good luck on the survey.', [{ text: 'OK', onPress: () => navigation.goBack() }]);
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Failed to start');
    }
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Start Survey</Text>
        <View style={{ width: 24 }} />
      </View>
      <View style={styles.body}>
        <View style={styles.iconBox}><Ionicons name="location" size={48} color="#00D4FF" /></View>
        <Text style={styles.surveyId}>{survey.surveyId}</Text>
        <Text style={styles.customer}>{survey.lead?.customerName}</Text>
        <Text style={styles.address}>{survey.lead?.address}</Text>

        <View style={styles.infoBox}>
          <Ionicons name="information-circle-outline" size={18} color="#F59E0B" />
          <Text style={styles.infoText}>  Your GPS location will be captured when you start the survey.</Text>
        </View>

        {geoStatus === 'captured' && (
          <View style={styles.geoBox}>
            <Ionicons name="checkmark-circle" size={18} color="#10B981" />
            <Text style={styles.geoText}>  Location captured</Text>
          </View>
        )}

        <TouchableOpacity style={styles.btn} onPress={handleStart} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : (
            <>
              <Ionicons name="play-circle" size={22} color="#000" />
              <Text style={styles.btnText}>  Start Now</Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32 },
  iconBox: { width: 100, height: 100, borderRadius: 25, backgroundColor: '#0066CC22', borderWidth: 1, borderColor: '#0066CC44', justifyContent: 'center', alignItems: 'center', marginBottom: 24 },
  surveyId: { color: '#00D4FF', fontSize: 18, fontWeight: '800', marginBottom: 8 },
  customer: { color: '#1A1A1A', fontSize: 22, fontWeight: '800', marginBottom: 4, textAlign: 'center' },
  address: { color: '#666666', fontSize: 14, textAlign: 'center', marginBottom: 32 },
  infoBox: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#F59E0B22', borderRadius: 12, padding: 14, marginBottom: 20, width: '100%' },
  infoText: { color: '#F59E0B', fontSize: 13, flex: 1 },
  geoBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#10B98122', borderRadius: 10, padding: 12, marginBottom: 16, width: '100%' },
  geoText: { color: '#10B981', fontWeight: '600' },
  btn: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#00D4FF', borderRadius: 16, paddingVertical: 18, paddingHorizontal: 40, marginTop: 8 },
  btnText: { color: '#000', fontWeight: '800', fontSize: 18 },
});