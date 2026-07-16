import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "http://192.168.29.246:3001/api";

const STATUS_COLORS = {
  confirmed: { bg: "#d1fae5", text: "#065f46" },
  pending: { bg: "#fef3c7", text: "#92400e" },
  cancelled: { bg: "#fee2e2", text: "#991b1b" },
  completed: { bg: "#dbeafe", text: "#1e40af" },
};

export default function BookingsScreen() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const stored = await AsyncStorage.getItem("bookings");
        const localBookings = stored ? JSON.parse(stored) : [];

        const token = await AsyncStorage.getItem("token");
        const res = await fetch(`${API_URL}/bookings`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        const remoteBookings = Array.isArray(data) ? data : [];

        setBookings([...localBookings, ...remoteBookings]);
      } catch {
        const stored = await AsyncStorage.getItem("bookings");
        setBookings(stored ? JSON.parse(stored) : []);
      } finally {
        setLoading(false);
      }
    };
    loadBookings();
  }, []);

  if (loading)
    return (
      <ActivityIndicator
        size="large"
        color="#f97316"
        style={{ flex: 1, marginTop: 60 }}
      />
    );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="ticket-outline" size={22} color="#f97316" />
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.count}>{bookings.length}</Text>
      </View>

      {bookings.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="calendar-outline" size={64} color="#e5e7eb" />
          <Text style={styles.emptyTitle}>No bookings yet</Text>
          <Text style={styles.emptySubtitle}>
            Book an experience and it'll show up here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookings}
          keyExtractor={(item) => item.id?.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const status = item.status || "pending";
            const colors = STATUS_COLORS[status] || STATUS_COLORS.pending;
            return (
              <View style={styles.card}>
                <View style={styles.cardTop}>
                  <Text style={styles.cardTitle} numberOfLines={2}>
                    {item.experience_title || item.experience?.title}
                  </Text>
                  <View style={[styles.badge, { backgroundColor: colors.bg }]}>
                    <Text style={[styles.badgeText, { color: colors.text }]}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </Text>
                  </View>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="calendar-outline" size={14} color="#6b7280" />
                  <Text style={styles.detailText}>
                    {" "}
                    {item.date || item.booking_date}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="time-outline" size={14} color="#6b7280" />
                  <Text style={styles.detailText}>
                    {" "}
                    {item.time || item.booking_time}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Ionicons name="people-outline" size={14} color="#6b7280" />
                  <Text style={styles.detailText}>
                    {" "}
                    {item.participants}{" "}
                    {item.participants > 1 ? "guests" : "guest"}
                  </Text>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.total}>${item.total}</Text>
                </View>
              </View>
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 16,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  title: { fontSize: 20, fontWeight: "bold", color: "#111827", flex: 1 },
  count: { fontSize: 13, color: "#9ca3af", fontWeight: "600" },
  list: { padding: 16 },
  card: {
    backgroundColor: "white",
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 8,
  },
  cardTitle: { fontSize: 15, fontWeight: "700", color: "#111827", flex: 1 },
  badge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 999 },
  badgeText: { fontSize: 12, fontWeight: "600" },
  detailRow: { flexDirection: "row", alignItems: "center", marginBottom: 6 },
  detailText: { fontSize: 13, color: "#6b7280" },
  cardFooter: {
    marginTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
    paddingTop: 10,
    alignItems: "flex-end",
  },
  total: { fontSize: 18, fontWeight: "bold", color: "#111827" },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginTop: 6,
    textAlign: "center",
  },
});
