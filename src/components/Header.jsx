import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useAuth } from "../context/AuthContext";

export default function Header({
  search,
  setSearch,
  favoritesCount,
  onHostClick,
  onLogoClick,
  onAuthClick,
  onBookingsClick,
}) {
  const { user, signOut } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const displayName =
    user?.user_metadata?.name || user?.email?.split("@")[0] || "Account";

  return (
    <View style={styles.header}>
      <View style={styles.headerGlow} />
      <View style={styles.headerInner}>
        <TouchableOpacity
          style={styles.brandButton}
          onPress={onLogoClick}
          activeOpacity={0.9}
        >
          <View style={styles.logoBadge}>
            <Ionicons name="compass-outline" size={18} color="#fff" />
          </View>
          <Text style={styles.brandText}>
            Wander<Text style={styles.brandAccent}>do</Text>
          </Text>
        </TouchableOpacity>

        <View style={styles.searchWrap}>
          <Ionicons name="search-outline" size={16} color="#f97316" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search experiences..."
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
          />
        </View>

        <TouchableOpacity
          style={styles.pillButton}
          onPress={onHostClick}
          activeOpacity={0.85}
        >
          <Ionicons name="sparkles-outline" size={14} color="#fff" />
          <Text style={styles.pillText}>Host</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onHostClick}
          activeOpacity={0.8}
        >
          <Ionicons name="add-circle-outline" size={18} color="#f97316" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={() => onBookingsClick()}
          activeOpacity={0.8}
        >
          <Ionicons name="heart-outline" size={18} color="#111827" />
          {favoritesCount > 0 && <View style={styles.badge} />}
        </TouchableOpacity>

        {user ? (
          <TouchableOpacity
            style={styles.accountButton}
            onPress={() => setMenuOpen((open) => !open)}
            activeOpacity={0.9}
          >
            <View style={styles.accountAvatar}>
              <Text style={styles.accountInitial}>
                {displayName.charAt(0).toUpperCase()}
              </Text>
            </View>
            {menuOpen && (
              <View style={styles.dropdown}>
                <Text style={styles.dropdownTitle}>{displayName}</Text>
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => {
                    setMenuOpen(false);
                    onBookingsClick();
                  }}
                >
                  <Ionicons name="calendar-outline" size={16} color="#6b7280" />
                  <Text style={styles.dropdownText}>My bookings</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => {
                    setMenuOpen(false);
                    signOut();
                  }}
                >
                  <Ionicons name="log-out-outline" size={16} color="#ef4444" />
                  <Text style={[styles.dropdownText, styles.dropdownDanger]}>
                    Log out
                  </Text>
                </TouchableOpacity>
              </View>
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.authButton}
            onPress={onAuthClick}
            activeOpacity={0.9}
          >
            <Ionicons name="person-outline" size={16} color="#fff" />
            <Text style={styles.authText}>Sign in</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#fff7ed",
    borderBottomWidth: 1,
    borderBottomColor: "#fed7aa",
    paddingHorizontal: 12,
    paddingVertical: 10,
    position: "relative",
    overflow: "hidden",
  },
  headerGlow: {
    position: "absolute",
    top: -20,
    right: -30,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(249, 115, 22, 0.12)",
  },
  headerInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  brandButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingRight: 4,
  },
  logoBadge: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#f97316",
    justifyContent: "center",
    alignItems: "center",
  },
  brandText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#111827",
  },
  brandAccent: {
    color: "#f97316",
  },
  searchWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#fed7aa",
    marginHorizontal: 4,
  },
  searchInput: {
    flex: 1,
    marginLeft: 6,
    fontSize: 14,
    color: "#111827",
    paddingVertical: 0,
  },
  pillButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "#111827",
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
  },
  pillText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },
  iconButton: {
    width: 38,
    height: 38,
    borderRadius: 999,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#fde68a",
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#f97316",
  },
  accountButton: {
    position: "relative",
  },
  accountAvatar: {
    width: 36,
    height: 36,
    borderRadius: 999,
    backgroundColor: "#f97316",
    justifyContent: "center",
    alignItems: "center",
  },
  accountInitial: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  authButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#111827",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
  },
  authText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "700",
  },
  dropdown: {
    position: "absolute",
    top: 46,
    right: 0,
    width: 170,
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    zIndex: 10,
  },
  dropdownTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
    paddingHorizontal: 6,
  },
  dropdownItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 6,
    paddingVertical: 8,
  },
  dropdownText: {
    color: "#374151",
    fontSize: 13,
  },
  dropdownDanger: {
    color: "#ef4444",
  },
});
