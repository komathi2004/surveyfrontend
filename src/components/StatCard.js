import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function StatCard({ label, value, icon, color = '#00D4FF', small }) {
  return (
    <View style={[styles.card, small && styles.small]}>
      <View style={[styles.iconBox, { backgroundColor: color + '22' }]}>
        <Ionicons name={icon} size={small ? 18 : 22} color={color} />
      </View>
      <Text style={styles.value}>{value ?? '—'}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: '#F5F5F5', borderRadius: 16, padding: 16, alignItems: 'center', flex: 1, marginHorizontal: 4, borderWidth: 1, borderColor: '#D0D0D0' },
  small: { padding: 12 },
  iconBox: { borderRadius: 10, padding: 8, marginBottom: 8 },
  value: { color: '#1A1A1A', fontSize: 22, fontWeight: '800', letterSpacing: -0.5 },
  label: { color: '#666666', fontSize: 11, fontWeight: '600', marginTop: 2, textAlign: 'center' },
});