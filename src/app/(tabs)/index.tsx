import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function Home() {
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
        <TextInput
          style={styles.input}
          placeholder="Search stationery, snacks, study gear…"
          placeholderTextColor="#9A95A8"
        />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionText}>
            Explore campus essentials — from notebooks and pens to snacks and
            water bottles.
          </Text>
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

  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4DFF7",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1F1B33",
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
  },
});
