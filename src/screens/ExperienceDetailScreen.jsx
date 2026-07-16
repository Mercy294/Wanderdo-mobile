import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  Alert,
  Modal,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useFavorites } from "../context/FavoritesContext";

export default function ExperienceDetailScreen({ navigation, route }) {
  const experience = route?.params?.experience || {};
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const isFav = isFavorite(experience.id);
  const [showBookingSheet, setShowBookingSheet] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("Today • 10:00 AM");

  const bookingSlots = [
    "Today • 10:00 AM",
    "Tomorrow • 2:00 PM",
    "This weekend • 4:00 PM",
  ];

  const imageUri =
    experience.image_url ||
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80";

  const handleBookingConfirm = async () => {
    setShowBookingSheet(false);

    const booking = {
      id: `${experience.id || "exp"}-${Date.now()}`,
      experience_title: experience.title || "Experience",
      experience: experience,
      date: new Date().toLocaleDateString(),
      time: selectedSlot,
      participants: 1,
      total: experience.price || 0,
      status: "confirmed",
    };

    try {
      const existing = await AsyncStorage.getItem("bookings");
      const parsed = existing ? JSON.parse(existing) : [];
      const updated = [booking, ...parsed];
      await AsyncStorage.setItem("bookings", JSON.stringify(updated));
    } catch (error) {
      console.log("Booking save failed", error);
    }

    Alert.alert(
      "Booking request sent",
      `You’re booked for ${experience.title || "this experience"} at ${selectedSlot}.`,
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.imageWrap}>
          <Image source={{ uri: imageUri }} style={styles.image} />
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={20} color="#111827" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.favoriteButton}
            onPress={() =>
              isFav ? removeFavorite(experience.id) : addFavorite(experience.id)
            }
          >
            <Ionicons
              name={isFav ? "heart" : "heart-outline"}
              size={18}
              color={isFav ? "#f43f5e" : "#111827"}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.content}>
          <View style={styles.badgeRow}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>
                {experience.category || "Experience"}
              </Text>
            </View>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={14} color="#f97316" />
              <Text style={styles.ratingText}>
                {experience.rating || "4.8"}
              </Text>
            </View>
          </View>

          <Text style={styles.title}>{experience.title || "Experience"}</Text>
          <Text style={styles.location}>
            <Ionicons name="location-outline" size={13} color="#6b7280" />{" "}
            {experience.location || "Location"}
          </Text>

          <Text style={styles.description}>
            {experience.description ||
              "Enjoy a memorable experience created for curious travelers looking for something special."}
          </Text>

          <View style={styles.infoCard}>
            <View style={styles.infoItem}>
              <Ionicons name="time-outline" size={16} color="#f97316" />
              <Text style={styles.infoText}>
                {experience.duration || "2 hours"}
              </Text>
            </View>
            <View style={styles.infoItem}>
              <Ionicons name="cash-outline" size={16} color="#f97316" />
              <Text style={styles.infoText}>
                ${experience.price || 0}/person
              </Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.bookButton}
            onPress={() => setShowBookingSheet(true)}
          >
            <Text style={styles.bookButtonText}>Book this experience</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Modal
        visible={showBookingSheet}
        transparent
        animationType="slide"
        onRequestClose={() => setShowBookingSheet(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalSheet}>
            <View style={styles.modalHandle} />
            <Text style={styles.modalTitle}>Reserve your spot</Text>
            <Text style={styles.modalSubtitle}>
              {experience.title || "This experience"} • ${experience.price || 0}
              /person
            </Text>

            {bookingSlots.map((slot) => (
              <TouchableOpacity
                key={slot}
                style={[
                  styles.slotButton,
                  selectedSlot === slot && styles.slotButtonActive,
                ]}
                onPress={() => setSelectedSlot(slot)}
              >
                <Text
                  style={[
                    styles.slotButtonText,
                    selectedSlot === slot && styles.slotButtonTextActive,
                  ]}
                >
                  {slot}
                </Text>
              </TouchableOpacity>
            ))}

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => setShowBookingSheet(false)}
              >
                <Text style={styles.secondaryButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.primaryButton}
                onPress={handleBookingConfirm}
              >
                <Text style={styles.primaryButtonText}>Confirm</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff7ed",
  },
  container: {
    flexGrow: 1,
    backgroundColor: "#fff7ed",
  },
  imageWrap: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 280,
    resizeMode: "cover",
  },
  backButton: {
    position: "absolute",
    top: 16,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  favoriteButton: {
    position: "absolute",
    top: 16,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.9)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 20,
  },
  badgeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  badge: {
    backgroundColor: "#fff7ed",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  badgeText: {
    color: "#f97316",
    fontSize: 11,
    fontWeight: "700",
  },
  ratingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    color: "#111827",
    fontSize: 13,
    fontWeight: "700",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 6,
  },
  location: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#374151",
    marginBottom: 16,
  },
  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#fed7aa",
    marginBottom: 18,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  infoText: {
    color: "#111827",
    fontSize: 14,
    fontWeight: "600",
  },
  bookButton: {
    backgroundColor: "#111827",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
  },
  bookButtonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(17,24,39,0.55)",
  },
  modalSheet: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 24,
  },
  modalHandle: {
    width: 48,
    height: 5,
    backgroundColor: "#e5e7eb",
    borderRadius: 999,
    alignSelf: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: "#6b7280",
    marginBottom: 16,
  },
  slotButton: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
    marginBottom: 10,
  },
  slotButtonActive: {
    borderColor: "#f97316",
    backgroundColor: "#fff7ed",
  },
  slotButtonText: {
    color: "#374151",
    fontSize: 14,
    fontWeight: "600",
  },
  slotButtonTextActive: {
    color: "#f97316",
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
    gap: 10,
  },
  secondaryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#374151",
    fontWeight: "700",
  },
  primaryButton: {
    flex: 1,
    backgroundColor: "#111827",
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
  },
});
