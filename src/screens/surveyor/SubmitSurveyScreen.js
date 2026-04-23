import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert, ActivityIndicator, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { submitSurvey } from '../../api/api';

const DISPOSITIONS = ['work_completed', 'work_not_completed', 'dispute', 'out_of_scope'];
const DISPUTE_REASONS = ['access_denied', 'ownership_issue', 'site_mismatch', 'customer_unavailable', 'other'];

export default function SubmitSurveyScreen({ route, navigation }) {
  const { survey } = route.params;
  const [disposition, setDisposition] = useState('');
  const [notes, setNotes] = useState('');
  const [disputeReason, setDisputeReason] = useState('');
  const [disputeDetails, setDisputeDetails] = useState('');
  const [outOfScopeDetails, setOutOfScopeDetails] = useState('');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const pickImages = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({ allowsMultipleSelection: true, mediaTypes: ImagePicker.MediaTypeOptions.Images, quality: 0.7 });
    if (!res.canceled) setImages(res.assets);
  };

  const handleSubmit = async () => {
    if (!disposition) return Alert.alert('Error', 'Select a disposition');
    if (disposition === 'dispute' && !disputeReason) return Alert.alert('Error', 'Select dispute reason');
    setLoading(true);

    let lat, lon;
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === 'granted') {
        const loc = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.High });
        lat = loc.coords.latitude; lon = loc.coords.longitude;
      }
    } catch {}

    try {
      const form = new FormData();
      form.append('disposition', disposition);
      form.append('dispositionNotes', notes);
      if (lat) form.append('latitude', lat);
      if (lon) form.append('longitude', lon);
      if (disposition === 'dispute') { form.append('disputeReason', disputeReason); form.append('disputeDetails', disputeDetails); }
      if (disposition === 'out_of_scope') form.append('outOfScopeDetails', outOfScopeDetails);

      images.forEach((img, i) => {
        form.append('images', { uri: img.uri, name: `image_${i}.jpg`, type: 'image/jpeg' });
      });

      await submitSurvey(survey._id, form);
      Alert.alert('Success', 'Survey submitted!', [{ text: 'OK', onPress: () => navigation.pop(2) }]);
    } catch (e) {
      Alert.alert('Error', e.response?.data?.message || 'Submission failed');
    }
    setLoading(false);
  };

  const DISP_COLORS = { work_completed: '#10B981', work_not_completed: '#F97316', dispute: '#EF4444', out_of_scope: '#8B5CF6' };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}><Ionicons name="arrow-back" size={24} color="#00D4FF" /></TouchableOpacity>
        <Text style={styles.title}>Submit Survey</Text>
        <View style={{ width: 24 }} />
      </View>
      <ScrollView contentContainerStyle={{ padding: 20 }}>
        <Text style={styles.label}>Disposition *</Text>
        <View style={styles.dispRow}>
          {DISPOSITIONS.map((d) => (
            <TouchableOpacity key={d} style={[styles.dispChip, disposition === d && { backgroundColor: (DISP_COLORS[d] || '#00D4FF') + '33', borderColor: DISP_COLORS[d] || '#00D4FF' }]} onPress={() => setDisposition(d)}>
              <Text style={[styles.dispChipText, disposition === d && { color: DISP_COLORS[d] || '#00D4FF' }]}>{d.replace(/_/g, ' ')}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {disposition === 'dispute' && (
          <>
            <Text style={styles.label}>Dispute Reason *</Text>
            <View style={styles.dispRow}>
              {DISPUTE_REASONS.map((r) => (
                <TouchableOpacity key={r} style={[styles.dispChip, disputeReason === r && styles.dispChipActive]} onPress={() => setDisputeReason(r)}>
                  <Text style={[styles.dispChipText, disputeReason === r && styles.dispChipTextActive]}>{r.replace(/_/g, ' ')}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <Text style={styles.label}>Dispute Details</Text>
            <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top' }]} placeholder="Describe the dispute..." placeholderTextColor="#4A5568" value={disputeDetails} onChangeText={setDisputeDetails} multiline />
          </>
        )}

        {disposition === 'out_of_scope' && (
          <>
            <Text style={styles.label}>Out of Scope Details</Text>
            <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top' }]} placeholder="Explain..." placeholderTextColor="#4A5568" value={outOfScopeDetails} onChangeText={setOutOfScopeDetails} multiline />
          </>
        )}

        <Text style={styles.label}>Notes</Text>
        <TextInput style={[styles.input, { height: 80, textAlignVertical: 'top' }]} placeholder="Additional notes..." placeholderTextColor="#4A5568" value={notes} onChangeText={setNotes} multiline />

        <Text style={styles.label}>Site Images</Text>
        <TouchableOpacity style={styles.imgPicker} onPress={pickImages}>
          <Ionicons name="camera-outline" size={24} color="#00D4FF" />
          <Text style={styles.imgPickerText}>Pick Images ({images.length} selected)</Text>
        </TouchableOpacity>
        <View style={styles.imgRow}>
          {images.map((img, i) => <Image key={i} source={{ uri: img.uri }} style={styles.thumb} />)}
        </View>

        <TouchableOpacity style={styles.btn} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.btnText}>Submit Survey</Text>}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 18, fontWeight: '800' },
  label: { color: '#666666', fontSize: 12, fontWeight: '600', marginBottom: 10, marginTop: 16, letterSpacing: 0.5 },
  dispRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  dispChip: { backgroundColor: '#F5F5F5', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  dispChipActive: { backgroundColor: '#0066CC33', borderColor: '#00D4FF' },
  dispChipText: { color: '#666666', fontSize: 12, fontWeight: '600', textTransform: 'capitalize' },
  dispChipTextActive: { color: '#00D4FF' },
  input: { backgroundColor: '#F5F5F5', borderRadius: 12, padding: 14, color: '#1A1A1A', fontSize: 15, borderWidth: 1, borderColor: '#D0D0D0' },
  imgPicker: { flexDirection: 'row', alignItems: 'center', gap: 10, backgroundColor: '#F5F5F5', borderRadius: 12, padding: 16, borderWidth: 1, borderColor: '#0066CC44', borderStyle: 'dashed' },
  imgPickerText: { color: '#00D4FF', fontWeight: '600', fontSize: 14 },
  imgRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10 },
  thumb: { width: 80, height: 80, borderRadius: 10 },
  btn: { backgroundColor: '#00D4FF', borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 24 },
  btnText: { color: '#000', fontWeight: '800', fontSize: 16 },
});