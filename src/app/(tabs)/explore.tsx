import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function Explore() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.text}>Explore</Text>
        <Text style={styles.hint}>
          Browse campus categories and pick up essentials for your next class.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCFF",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    gap: 8,
  },
  text: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1F1B33",
  },
  hint: {
    fontSize: 14,
    color: "#6B657C",
    textAlign: "center",
    paddingHorizontal: 24,
  },
});
