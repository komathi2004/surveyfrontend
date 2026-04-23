import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { getNotifications, markRead, markAllRead, deleteNotification } from '../../api/api';

const TYPE_ICONS = { survey_assigned: 'clipboard', survey_completed: 'checkmark-circle', dispute_flagged: 'warning', out_of_scope_flagged: 'close-circle', engineer_swapped: 'swap-horizontal', survey_reassigned: 'refresh-circle', general: 'notifications' };
const TYPE_COLORS = { survey_assigned: '#3B82F6', survey_completed: '#10B981', dispute_flagged: '#EF4444', out_of_scope_flagged: '#8B5CF6', engineer_swapped: '#F59E0B', survey_reassigned: '#F97316', general: '#6B7280' };

export default function NotificationsScreen() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [unread, setUnread] = useState(0);

  const load = async () => {
    try {
      const res = await getNotifications({ limit: 50 });
      setNotifications(res.data.data);
      setUnread(res.data.unreadCount);
    } catch {}
    setLoading(false); setRefreshing(false);
  };

  useEffect(() => { load(); }, []);

  const handleRead = async (id) => {
    try { await markRead(id); load(); } catch {}
  };

  const handleMarkAll = async () => {
    try { await markAllRead(); load(); } catch {}
  };

  const handleDelete = async (id) => {
    try { await deleteNotification(id); setNotifications((prev) => prev.filter((n) => n._id !== id)); } catch {}
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>Notifications {unread > 0 && <Text style={styles.badge}> {unread} </Text>}</Text>
        {unread > 0 && (
          <TouchableOpacity onPress={handleMarkAll} style={styles.markAll}>
            <Text style={styles.markAllText}>Mark all read</Text>
          </TouchableOpacity>
        )}
      </View>

      {loading ? <ActivityIndicator style={{ marginTop: 40 }} size="large" color="#00D4FF" /> : (
        <FlatList data={notifications} keyExtractor={(i) => i._id} contentContainerStyle={{ padding: 16 }}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => { setRefreshing(true); load(); }} tintColor="#00D4FF" />}
          renderItem={({ item }) => {
            const color = TYPE_COLORS[item.type] || '#6B7280';
            const icon = TYPE_ICONS[item.type] || 'notifications';
            return (
              <TouchableOpacity style={[styles.card, !item.isRead && styles.cardUnread]} onPress={() => !item.isRead && handleRead(item._id)} activeOpacity={0.8}>
                <View style={[styles.iconBox, { backgroundColor: color + '22' }]}>
                  <Ionicons name={icon} size={20} color={color} />
                </View>
                <View style={{ flex: 1, marginLeft: 12 }}>
                  <Text style={styles.notifTitle}>{item.title}</Text>
                  <Text style={styles.notifMsg} numberOfLines={2}>{item.message}</Text>
                  <Text style={styles.notifTime}>{new Date(item.createdAt).toLocaleString()}</Text>
                </View>
                {!item.isRead && <View style={styles.dot} />}
                <TouchableOpacity onPress={() => handleDelete(item._id)} style={styles.deleteBtn}>
                  <Ionicons name="trash-outline" size={16} color="#EF4444" />
                </TouchableOpacity>
              </TouchableOpacity>
            );
          }}
          ListEmptyComponent={<View style={styles.emptyBox}><Ionicons name="notifications-off-outline" size={48} color="#1E2530" /><Text style={styles.empty}>No notifications</Text></View>}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 16 },
  title: { color: '#1A1A1A', fontSize: 22, fontWeight: '800' },
  badge: { backgroundColor: '#EF4444', color: '#FFFFFF', borderRadius: 10, fontSize: 12, fontWeight: '800', paddingHorizontal: 6 },
  markAll: { backgroundColor: '#0066CC22', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6 },
  markAllText: { color: '#00D4FF', fontSize: 12, fontWeight: '700' },
  card: { flexDirection: 'row', alignItems: 'flex-start', backgroundColor: '#F5F5F5', borderRadius: 14, padding: 14, marginBottom: 10, borderWidth: 1, borderColor: '#D0D0D0' },
  cardUnread: { borderColor: '#0066CC44', backgroundColor: '#0066CC08' },
  iconBox: { borderRadius: 10, padding: 10, marginTop: 2 },
  notifTitle: { color: '#1A1A1A', fontWeight: '700', fontSize: 14, marginBottom: 3 },
  notifMsg: { color: '#666666', fontSize: 13, lineHeight: 18 },
  notifTime: { color: '#888888', fontSize: 11, marginTop: 6 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#00D4FF', marginTop: 6, marginRight: 8 },
  deleteBtn: { padding: 6, marginLeft: 4 },
  emptyBox: { alignItems: 'center', marginTop: 80, gap: 12 },
  empty: { color: '#888888', fontSize: 15, textAlign: 'center' },
});


