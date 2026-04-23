import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getAllUsers, updateUser } from '../../api/api';

const ROLE_COLORS = { manager: '#8B5CF6', surveyor: '#00D4FF', site_engineer: '#F59E0B', stakeholder: '#10B981' };

export default function UsersScreen({ navigation }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = async () => {
    try { const res = await getAllUsers(); setUsers(res.data.data); }
    catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const toggleActive = async (user) => {
    try {
      await updateUser(user._id, { isActive: !user.isActive });
      setUsers((prev) => prev.map((u) => u._id === user._id ? { ...u, isActive: !u.isActive } : u));
    } catch (e) { Alert.alert('Error', e.response?.data?.message); }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Users</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => navigation.navigate('CreateUser')}>
          <Ionicons name="add" size={22} color="#000" />
        </TouchableOpacity>
      </View>
      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={users} keyExtractor={(i) => i._id} contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />}
          renderItem={({ item }) => {
            const rc = ROLE_COLORS[item.role] || '#6B7280';
            return (
              <View style={styles.card}>
                <View style={[styles.avatar, { backgroundColor: rc + '22' }]}>
                  <Text style={[styles.avatarText, { color: rc }]}>{item.name?.charAt(0)}</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.name}>{item.name}</Text>
                  <Text style={styles.meta}>{item.email || item.mobile}</Text>
                  <View style={[styles.roleBadge, { backgroundColor: rc + '22', borderColor: rc }]}>
                    <Text style={[styles.roleText, { color: rc }]}>{item.role?.replace('_', ' ').toUpperCase()}</Text>
                  </View>
                </View>
                <TouchableOpacity onPress={() => toggleActive(item)} style={[styles.toggle, { backgroundColor: item.isActive ? '#10B98122' : '#EF444422' }]}>
                  <Text style={{ color: item.isActive ? '#10B981' : '#EF4444', fontSize: 11, fontWeight: '700' }}>{item.isActive ? 'Active' : 'Inactive'}</Text>
                </TouchableOpacity>
              </View>
            );
          }}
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
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F5F5F5', borderRadius: 14, padding: 16, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  avatar: { width: 48, height: 48, borderRadius: 24, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  avatarText: { fontWeight: '800', fontSize: 20 },
  name: { color: '#1A1A1A', fontWeight: '700', fontSize: 15 },
  meta: { color: '#666666', fontSize: 12, marginBottom: 6 },
  roleBadge: { borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3, borderWidth: 1, alignSelf: 'flex-start' },
  roleText: { fontSize: 9, fontWeight: '800' },
  toggle: { borderRadius: 8, paddingHorizontal: 10, paddingVertical: 6 },
});