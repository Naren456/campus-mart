import { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useWindowDimensions } from "react-native";
import { CATEGORIES } from "@/data/categories";
import CategoryCard from "@/components/CategoryCard";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  const columns = width >= 600 ? 3 : 2;
  const cardWidth = (width - 32 - (columns - 1) * 12) / columns;

  const handleClear = () => {
    setSearchQuery("");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Text style={styles.appName}>CampusStore</Text>
          <Text style={styles.dot}>·</Text>
          <Text style={styles.location}>Greenfield University Campus</Text>
        </View>
        <Text style={styles.tagline}>Ready for your next class</Text>
      </View>

      <View style={styles.searchArea}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search stationery, snacks, study gear…"
            placeholderTextColor="#9A95A8"
          />
          {searchQuery.trim().length > 0 ? (
            <TouchableOpacity
              style={styles.clearButton}
              onPress={handleClear}
              accessibilityLabel="Clear search"
            >
              <Text style={styles.clearText}>×</Text>
            </TouchableOpacity>
          ) : null}
        </View>
        {searchQuery.trim().length > 0 ? (
          <Text style={styles.preview}>
            Searching for: “{searchQuery}”
          </Text>
        ) : null}
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Explore campus essentials — from notebooks and pens to snacks and
            water bottles.
          </Text>
          <View style={styles.grid}>
            {CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                width={cardWidth}
                onPress={(selected) => {
                  router.push({
                    pathname: "/category/[id]",
                    params: { id: selected.id },
                  });
                }}
              />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCFF",
  },

  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    marginBottom: 16,
  },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  appName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1F1B33",
  },

  dot: {
    color: "#A78BFA",
  },

  location: {
    fontSize: 14,
    color: "#6B657C",
  },

  tagline: {
    fontSize: 15,
    fontWeight: "600",
    color: "#5B21B6",
    marginTop: 4,
  },

  searchArea: {
    marginHorizontal: 16,
    marginBottom: 20,
  },

  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  input: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4DFF7",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1F1B33",
  },

  clearButton: {
    padding: 6,
  },

  clearText: {
    fontSize: 22,
    color: "#5B21B6",
  },

  preview: {
    marginTop: 6,
    fontSize: 14,
    color: "#6B657C",
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  section: {
    marginBottom: 16,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F1B33",
    marginBottom: 8,
  },

  sectionText: {
    fontSize: 14,
    color: "#6B657C",
    lineHeight: 20,
    marginBottom: 14,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
});
