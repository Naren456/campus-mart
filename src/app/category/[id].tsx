import { useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { CATEGORIES } from "@/data/categories";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const category = CATEGORIES.find((item) => item.id === id);

  useEffect(() => {
    router.setOptions({
      title: category?.name ?? "Category",
      headerShown: true,
    });
  }, [category?.name, id]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {category ? (
          <>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.placeholder}>Products coming next</Text>
          </>
        ) : (
          <View style={styles.notFoundContainer}>
            <Text style={styles.notFound}>Category not found</Text>
            <Text style={styles.hint}>
              The category id “{id}” does not exist. Go back and pick a
              category.
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FDFCFF",
  },

  scrollView: {
    flex: 1,
  },

  content: {
    padding: 24,
    paddingTop: 16,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1F1B33",
    textAlign: "center",
    marginBottom: 8,
  },

  placeholder: {
    fontSize: 15,
    color: "#5B21B6",
    fontWeight: "600",
  },

  notFoundContainer: {
    alignItems: "center",
    paddingHorizontal: 24,
  },

  notFound: {
    fontSize: 20,
    fontWeight: "700",
    color: "#B02A37",
    textAlign: "center",
    marginBottom: 8,
  },

  hint: {
    fontSize: 14,
    color: "#6B657C",
    textAlign: "center",
    lineHeight: 20,
  },
});
