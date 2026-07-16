import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
  ActivityIndicator,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

const API_URL = "http://192.168.29.246:3001/api";

const CATEGORIES = [
  { name: "Classes", icon: "school-outline" },
  { name: "Hiking", icon: "trail-sign-outline" },
  { name: "Photography", icon: "camera-outline" },
  { name: "Sports", icon: "football-outline" },
  { name: "Tours", icon: "map-outline" },
];

export default function HomeScreen({ navigation }) {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    fetchExperiences();
  }, []);

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/experiences`);
      const data = await res.json();
      setExperiences(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to fetch:", err);
      setExperiences([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = experiences.filter((e) => {
    const matchCategory =
      activeCategory === "All" || e.category === activeCategory;
    const matchSearch =
      !search.trim() ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchSearch;
  });

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.categoryPill,
        activeCategory === item && styles.categoryPillActive,
      ]}
      onPress={() => setActiveCategory(item)}
    >
      <Text
        style={[
          styles.categoryText,
          activeCategory === item && styles.categoryTextActive,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  const renderCard = ({ item }) => {
    const isFav = isFavorite(item.id);
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          navigation.navigate("ExperienceDetail", { experience: item })
        }
      >
        <Image source={{ uri: item.image_url }} style={styles.cardImage} />
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>{item.category}</Text>
        </View>
        <TouchableOpacity
          style={styles.heartButton}
          onPress={() =>
            isFav ? removeFavorite(item.id) : addFavorite(item.id)
          }
        >
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={18}
            color={isFav ? "#f43f5e" : "white"}
          />
        </TouchableOpacity>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <View style={styles.cardMeta}>
            <Ionicons name="location-outline" size={12} color="#6b7280" />
            <Text style={styles.cardLocation} numberOfLines={1}>
              {" "}
              {item.location}
            </Text>
          </View>
          <View style={styles.cardMeta}>
            <Ionicons name="time-outline" size={12} color="#6b7280" />
            <Text style={styles.cardDuration}> {item.duration}</Text>
          </View>
          <View style={styles.cardFooter}>
            <Text style={styles.cardPrice}>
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
    );
  };

  return (
    <View style={styles.container}>
      {/* Hero Banner */}
      <View style={styles.hero}>
        <Image
          source={{
            uri: "https://d64gsuwffb70l.cloudfront.net/6a3e43d837d3c1bbffb17e9f_1782465654463_de34784b.png",
          }}
          style={styles.heroImage}
        />
        <View style={styles.heroOverlay} />
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>Find your next</Text>
          <Text style={styles.heroHighlight}>unforgettable</Text>
          <Text style={styles.heroTitle}>thing to do</Text>
          <View style={styles.heroStats}>
            <Text style={styles.heroStat}>80+ Cities</Text>
            <Text style={styles.heroStatDot}>·</Text>
            <Text style={styles.heroStat}>500K+ Guests</Text>
            <Text style={styles.heroStatDot}>·</Text>
            <Text style={styles.heroStat}>4.9 ★</Text>
          </View>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={17} color="#6b7280" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search experiences, places..."
          placeholderTextColor="#9ca3af"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={17} color="#9ca3af" />
          </TouchableOpacity>
        )}
      </View>

      {/* Categories */}
      <View style={{ flexShrink: 1 }}>
        <FlatList
          data={["All", ...CATEGORIES.map((c) => c.name)]}
          renderItem={renderCategory}
          keyExtractor={(item) => item}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesList}
        />
      </View>

      {/* Section Title */}
      <View style={styles.sectionHeader}>
        <Ionicons name="sparkles" size={18} color="#f97316" />
        <Text style={styles.sectionTitle}>Explore experiences</Text>
        <Text style={styles.resultCount}>{filtered.length} results</Text>
      </View>

      {/* Experiences Grid */}
      {loading ? (
        <ActivityIndicator
          size="large"
          color="#f97316"
          style={{ marginTop: 40 }}
        />
      ) : filtered.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No experiences found</Text>
          <TouchableOpacity
            onPress={() => {
              setSearch("");
              setActiveCategory("All");
            }}
          >
            <Text style={styles.resetText}>Reset filters</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderCard}
          keyExtractor={(item) => item.id?.toString()}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },

  // Hero
  hero: { height: 260, position: "relative" },
  heroImage: { width: "100%", height: "100%", resizeMode: "cover" },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  heroContent: {
    position: "absolute",
    top: 66,
    bottom: 16,
    left: 16,
    right: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "white",
    lineHeight: 28,
  },
  heroHighlight: {
    fontSize: 28,
    fontWeight: "900",
    color: "#fb923c",
    lineHeight: 24,
  },
  heroStats: { flexDirection: "row", marginTop: 16, alignItems: "center" }, // was marginTop: 30
  heroStat: {
    fontSize: 12,
    color: "rgba(255,255,255,0.85)",
    fontWeight: "600",
  },
  heroStatDot: { color: "rgba(255,255,255,0.5)", marginHorizontal: 6 },

  // Search
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    margin: 16,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 3,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 15, color: "#1f2937" },

  // Categories
  categoriesList: {
    paddingHorizontal: 16,
    paddingBottom: 24,
    paddingTop: 4,
    flexDirection: "row",
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginRight: 8,
    height: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryPillActive: { backgroundColor: "#f97316", borderColor: "#f97316" },
  categoryText: { fontSize: 13, fontWeight: "600", color: "#6b7280" },
  categoryTextActive: { color: "white" },

  // Section
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 12,
    paddingTop: 0,
    gap: 6,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#111827", flex: 1 },
  resultCount: { fontSize: 13, color: "#9ca3af" },

  // Cards
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  columnWrapper: { justifyContent: "space-between" },
  card: {
    backgroundColor: "white",
    borderRadius: 20,
    marginBottom: 16,
    width: "48%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    overflow: "hidden",
  },
  cardImage: { width: "100%", height: 140, resizeMode: "cover" },
  categoryBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "rgba(255,255,255,0.9)",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  categoryBadgeText: { fontSize: 10, fontWeight: "700", color: "#1f2937" },
  heartButton: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 999,
    padding: 6,
  },
  cardContent: { padding: 10 },
  cardTitle: { fontSize: 13, fontWeight: "700", color: "#111827" },
  cardMeta: { flexDirection: "row", alignItems: "center", marginTop: 4 },
  cardLocation: { fontSize: 11, color: "#6b7280", flex: 1 },
  cardDuration: { fontSize: 11, color: "#6b7280" },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  cardPrice: { fontSize: 15, fontWeight: "bold", color: "#f97316" },
  perPerson: { fontSize: 10, fontWeight: "400", color: "#9ca3af" },
  ratingRow: { flexDirection: "row", alignItems: "center" },
  rating: { fontSize: 12, fontWeight: "600", color: "#111827" },

  // Empty
  empty: { alignItems: "center", marginTop: 60 },
  emptyText: { fontSize: 16, color: "#6b7280", marginBottom: 12 },
  resetText: { fontSize: 14, color: "#f97316", fontWeight: "600" },
});
