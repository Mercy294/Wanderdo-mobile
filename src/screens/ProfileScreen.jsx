import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useAuth } from "../context/AuthContext";
import { useFavorites } from "../context/FavoritesContext";

export default function ProfileScreen({ navigation }) {
  const { user, signOut } = useAuth();
  const { favorites } = useFavorites();
  const [bookingCount, setBookingCount] = useState(0);

  const displayName = user?.name || user?.email?.split("@")[0] || "Guest";
  const initial = displayName.charAt(0).toUpperCase();

  useEffect(() => {
    const loadBookings = async () => {
      try {
        const stored = await AsyncStorage.getItem("bookings");
        const bookings = stored ? JSON.parse(stored) : [];
        setBookingCount(Array.isArray(bookings) ? bookings.length : 0);
      } catch {
        setBookingCount(0);
      }
    };

    loadBookings();
  }, []);

  const menuItems = [
    {
      icon: "ticket-outline",
      label: "My Bookings",
      onPress: () => navigation.navigate("Bookings"),
    },
    {
      icon: "heart-outline",
      label: "Saved Experiences",
      onPress: () => navigation.navigate("Saved"),
    },
    { icon: "help-circle-outline", label: "Help & Support", onPress: () => {} },
    { icon: "shield-outline", label: "Privacy Policy", onPress: () => {} },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.heroSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initial}</Text>
        </View>
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        {user?.is_host && (
          <View style={styles.hostBadge}>
            <Ionicons name="star" size={12} color="#f97316" />
            <Text style={styles.hostBadgeText}>Host</Text>
          </View>
        )}
      </View>

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{bookingCount}</Text>
          <Text style={styles.statLabel}>Bookings</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{favorites.length}</Text>
          <Text style={styles.statLabel}>Saved</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.stat}>
          <Text style={styles.statValue}>{user?.rating || "0"}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      {/* Menu */}
      <View style={styles.menu}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.menuItem}
            onPress={item.onPress}
          >
            <View style={styles.menuIconWrap}>
              <Ionicons name={item.icon} size={20} color="#f97316" />
            </View>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Ionicons name="chevron-forward" size={18} color="#d1d5db" />
          </TouchableOpacity>
        ))}
      </View>

      {/* Logout */}
      <TouchableOpacity style={styles.logoutBtn} onPress={signOut}>
        <Ionicons name="log-out-outline" size={20} color="#ef4444" />
        <Text style={styles.logoutText}>Log Out</Text>
      </TouchableOpacity>

      <Text style={styles.version}>Wanderdo v1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  heroSection: {
    backgroundColor: "white",
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: "#f97316",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
    shadowColor: "#f97316",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  avatarText: { fontSize: 36, fontWeight: "bold", color: "white" },
  name: { fontSize: 22, fontWeight: "bold", color: "#111827" },
  email: { fontSize: 14, color: "#6b7280", marginTop: 4 },
  hostBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 8,
    backgroundColor: "#fff7ed",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#fed7aa",
  },
  hostBadgeText: { fontSize: 12, fontWeight: "600", color: "#f97316" },
  statsRow: {
    flexDirection: "row",
    backgroundColor: "white",
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  stat: { flex: 1, alignItems: "center" },
  statValue: { fontSize: 22, fontWeight: "bold", color: "#111827" },
  statLabel: { fontSize: 12, color: "#6b7280", marginTop: 4 },
  statDivider: { width: 1, backgroundColor: "#f3f4f6" },
  menu: {
    backgroundColor: "white",
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 16,
    overflow: "hidden",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f9fafb",
    gap: 12,
  },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#fff7ed",
    justifyContent: "center",
    alignItems: "center",
  },
  menuLabel: { flex: 1, fontSize: 15, fontWeight: "500", color: "#111827" },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    margin: 16,
    padding: 16,
    backgroundColor: "#fff1f2",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#fecdd3",
  },
  logoutText: { fontSize: 15, fontWeight: "600", color: "#ef4444" },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: "#d1d5db",
    marginBottom: 32,
  },
});
