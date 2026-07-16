import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

const API_URL = "http://192.168.29.246:3001/api";
const CATEGORIES = [
  "All",
  "Classes",
  "Hiking",
  "Photography",
  "Sports",
  "Tours",
];

export default function ExploreScreen({ navigation }) {
  const [experiences, setExperiences] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();

  useEffect(() => {
    fetch(`${API_URL}/experiences`)
      .then((r) => r.json())
      .then((data) => {
        setExperiences(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = experiences.filter((e) => {
    const matchCat = activeCategory === "All" || e.category === activeCategory;
    const matchSearch =
      !search.trim() ||
      e.title?.toLowerCase().includes(search.toLowerCase()) ||
      e.location?.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const renderCard = ({ item }) => {
    const isFav = isFavorite(item.id);
    const imageUri =
      item.image_url ||
      "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=800&q=80";

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.9}
        onPress={() =>
          navigation.navigate("ExperienceDetail", { experience: item })
        }
      >
        <Image source={{ uri: imageUri }} style={styles.cardImage} />
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryBadgeText}>{item.category}</Text>
        </View>
        <TouchableOpacity
          style={styles.heartBtn}
          activeOpacity={0.8}
          onPress={() =>
            isFav ? removeFavorite(item.id) : addFavorite(item.id)
          }
        >
          <Ionicons
            name={isFav ? "heart" : "heart-outline"}
            size={15}
            color={isFav ? "#f43f5e" : "white"}
          />
        </TouchableOpacity>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.cardLocation} numberOfLines={1}>
            <Ionicons name="location-outline" size={11} color="#6b7280" />{" "}
            {item.location}
          </Text>
          <View style={styles.cardFooter}>
            <Text style={styles.cardPrice}>
              ${item.price}
              <Text style={styles.perPerson}>/person</Text>
            </Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={11} color="#f97316" />
              <Text style={styles.rating}> {item.rating}</Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#f97316" />
            <Text style={styles.loadingText}>Loading experiences...</Text>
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
            ListHeaderComponent={
              <>
                <View style={styles.headerWrap}>
                  <View style={styles.headerTextWrap}>
                    <View style={styles.headerPill}>
                      <Ionicons
                        name="sparkles-outline"
                        size={12}
                        color="#f97316"
                      />
                      <Text style={styles.headerPillText}>Curated picks</Text>
                    </View>
                    <Text style={styles.pageTitle}>Explore experiences</Text>
                    <Text style={styles.pageSubtitle}>
                      Find your next favorite activity
                    </Text>
                  </View>
                  <View style={styles.pageBadge}>
                    <Text style={styles.pageBadgeText}>
                      {filtered.length} spots
                    </Text>
                  </View>
                </View>

                <View style={styles.searchBox}>
                  <Ionicons name="search-outline" size={18} color="#9ca3af" />
                  <TextInput
                    style={styles.searchInput}
                    placeholder="Search experiences..."
                    placeholderTextColor="#9ca3af"
                    value={search}
                    onChangeText={setSearch}
                  />
                  {search.length > 0 && (
                    <TouchableOpacity onPress={() => setSearch("")}>
                      <Ionicons name="close-circle" size={18} color="#9ca3af" />
                    </TouchableOpacity>
                  )}
                </View>

                <FlatList
                  data={CATEGORIES}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={(i) => i}
                  contentContainerStyle={styles.catList}
                  renderItem={({ item }) => (
                    <TouchableOpacity
                      style={[
                        styles.catPill,
                        activeCategory === item && styles.catPillActive,
                      ]}
                      onPress={() => setActiveCategory(item)}
                    >
                      <Text
                        style={[
                          styles.catText,
                          activeCategory === item && styles.catTextActive,
                        ]}
                      >
                        {item}
                      </Text>
                    </TouchableOpacity>
                  )}
                />

                <View style={styles.sectionRow}>
                  <Text style={styles.sectionTitle}>All Experiences</Text>
                  <View style={styles.resultCountPill}>
                    <Text style={styles.resultCount}>
                      {filtered.length} results
                    </Text>
                  </View>
                </View>
              </>
            }
            ListEmptyComponent={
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
            }
          />
        )}
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f3f4f6" },
  safeArea: { flex: 1 },
  headerWrap: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 12,
  },
  headerTextWrap: { flex: 1, paddingRight: 12 },
  headerPill: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 4,
    backgroundColor: "#fff7ed",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginBottom: 8,
  },
  headerPillText: {
    color: "#f97316",
    fontSize: 11,
    fontWeight: "700",
  },
  pageTitle: { fontSize: 22, fontWeight: "800", color: "#111827" },
  pageSubtitle: { marginTop: 4, fontSize: 13, color: "#6b7280" },
  pageBadge: {
    paddingHorizontal: 10,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: "#fff7ed",
  },
  pageBadgeText: { color: "#f97316", fontSize: 12, fontWeight: "700" },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingBottom: 40,
  },
  loadingText: { marginTop: 10, fontSize: 14, color: "#6b7280" },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    marginHorizontal: 12,
    marginBottom: 10,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    width: "95%",
    alignSelf: "center",
  },
  searchInput: { flex: 1, fontSize: 14, color: "#111827", paddingVertical: 2 },
  catList: { paddingHorizontal: 16, paddingBottom: 10, gap: 8 },
  catPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    marginRight: 8,
  },
  catPillActive: { backgroundColor: "#f97316", borderColor: "#f97316" },
  catText: { fontSize: 13, fontWeight: "600", color: "#6b7280" },
  catTextActive: { color: "white" },
  sectionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 12,
  },
  sectionTitle: { fontSize: 17, fontWeight: "700", color: "#111827" },
  resultCountPill: {
    backgroundColor: "#f3f4f6",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  resultCount: { fontSize: 12, color: "#6b7280", fontWeight: "600" },
  listContent: { paddingHorizontal: 16, paddingBottom: 24 },
  columnWrapper: { justifyContent: "space-between" },
  card: {
    backgroundColor: "white",
    borderRadius: 18,
    marginBottom: 16,
    width: "48%",
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#f3f4f6",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  cardImage: { width: "100%", height: 128, resizeMode: "cover" },
  categoryBadge: {
    position: "absolute",
    top: 8,
    left: 8,
    backgroundColor: "rgba(255,255,255,0.94)",
    borderRadius: 999,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  categoryBadgeText: { fontSize: 10, fontWeight: "700", color: "#1f2937" },
  heartBtn: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.35)",
    borderRadius: 999,
    padding: 5,
  },
  cardContent: { padding: 12 },
  cardTitle: { fontSize: 13, fontWeight: "700", color: "#111827" },
  cardLocation: { fontSize: 11, color: "#6b7280", marginTop: 4 },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 8,
  },
  cardPrice: { fontSize: 14, fontWeight: "700", color: "#f97316" },
  perPerson: { fontSize: 10, fontWeight: "400", color: "#9ca3af" },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff7ed",
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 999,
  },
  rating: { fontSize: 11, fontWeight: "600", color: "#111827" },
  empty: { alignItems: "center", marginTop: 60, paddingHorizontal: 24 },
  emptyText: { fontSize: 15, color: "#6b7280", marginBottom: 10 },
  resetText: { fontSize: 14, color: "#f97316", fontWeight: "600" },
});
