import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

const API_URL = "http://192.168.29.246:3001/api";

export default function SavedScreen({ navigation }) {
  const { favorites, removeFavorite, isFavorite } = useFavorites();
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/experiences`)
      .then((r) => r.json())
      .then((data) => {
        const saved = (Array.isArray(data) ? data : []).filter((e) =>
          favorites.includes(e.id),
        );
        setExperiences(saved);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [favorites]);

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
        <Ionicons name="heart" size={22} color="#f43f5e" />
        <Text style={styles.title}>Saved Experiences</Text>
        <Text style={styles.count}>{experiences.length}</Text>
      </View>

      {experiences.length === 0 ? (
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={64} color="#e5e7eb" />
          <Text style={styles.emptyTitle}>Nothing saved yet</Text>
          <Text style={styles.emptySubtitle}>
            Tap the heart on any experience to save it here.
          </Text>
        </View>
      ) : (
        <FlatList
          data={experiences}
          keyExtractor={(item) => item.id?.toString()}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                navigation.navigate("ExperienceDetail", { experience: item })
              }
            >
              <Image
                source={{ uri: item.image_url }}
                style={styles.cardImage}
              />
              <View style={styles.categoryBadge}>
                <Text style={styles.categoryBadgeText}>{item.category}</Text>
              </View>
              <TouchableOpacity
                style={styles.removeBtn}
                onPress={() => removeFavorite(item.id)}
              >
                <Ionicons name="heart" size={18} color="#f43f5e" />
              </TouchableOpacity>
              <View style={styles.cardContent}>
                <Text style={styles.cardTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <View style={styles.metaRow}>
                  <Ionicons name="location-outline" size={12} color="#6b7280" />
                  <Text style={styles.metaText}> {item.location}</Text>
                </View>
                <View style={styles.metaRow}>
                  <Ionicons name="time-outline" size={12} color="#6b7280" />
                  <Text style={styles.metaText}> {item.duration}</Text>
                </View>
                <View style={styles.cardFooter}>
                  <Text style={styles.price}>
                    ${item.price}
                    <Text style={styles.perPerson}>/person</Text>
                  </Text>
                  <View style={styles.ratingRow}>
                    <Ionicons name="star" size={12} color="#f97316" />
                    <Text style={styles.rating}> {item.rating}</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          )}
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
    marginBottom: 16,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
  },
  cardImage: { width: "100%", height: 180, resizeMode: "cover" },
  categoryBadge: {
    position: "absolute",
    top: 12,
    left: 12,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryBadgeText: { fontSize: 11, fontWeight: "700", color: "#1f2937" },
  removeBtn: {
    position: "absolute",
    top: 12,
    right: 12,
    backgroundColor: "white",
    borderRadius: 999,
    padding: 8,
    elevation: 2,
  },
  cardContent: { padding: 14 },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 6,
  },
  metaRow: { flexDirection: "row", alignItems: "center", marginBottom: 4 },
  metaText: { fontSize: 12, color: "#6b7280" },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#f3f4f6",
  },
  price: { fontSize: 16, fontWeight: "bold", color: "#f97316" },
  perPerson: { fontSize: 11, fontWeight: "400", color: "#9ca3af" },
  ratingRow: { flexDirection: "row", alignItems: "center" },
  rating: { fontSize: 12, fontWeight: "600", color: "#111827" },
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
