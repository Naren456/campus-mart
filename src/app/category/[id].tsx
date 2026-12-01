import { useEffect } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function CategoryScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const category = CATEGORIES.find((item) => item.id === id);
  const categoryProducts =
    category !== undefined
      ? PRODUCTS.filter((product) => product.categoryId === id)
      : [];

  useEffect(() => {
    router.setOptions({
      title: category?.name ?? "Category",
      headerShown: true,
    });
  }, [category?.name, id]);

  const handleAdd = (product: typeof PRODUCTS[number]) => {
    Alert.alert(
      "Coming soon!",
      `${product.name} will be added to your cart soon.`,
      [{ text: "OK" }]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        {category === undefined ? (
          <View style={styles.notFoundContainer}>
            <Text style={styles.notFound}>Category not found</Text>
            <Text style={styles.hint}>
              The category id “{id}” does not exist. Go back and pick a
              category.
            </Text>
          </View>
        ) : categoryProducts.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No products yet</Text>
            <Text style={styles.emptyHint}>
              This category is valid, but the catalog is empty. Check back
              soon for new campus essentials.
            </Text>
          </View>
        ) : (
          <>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} item{categoryProducts.length !== 1 ? "s" : ""}
            </Text>
            <View style={styles.grid}>
              {categoryProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={handleAdd}
                />
              ))}
            </View>
          </>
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
    padding: 16,
    paddingTop: 8,
    alignItems: "center",
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1F1B33",
    textAlign: "center",
    marginBottom: 4,
  },

  count: {
    fontSize: 14,
    color: "#6B657C",
    marginBottom: 16,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
    width: "100%",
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

  emptyContainer: {
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: 40,
  },

  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1F1B33",
    textAlign: "center",
    marginBottom: 8,
  },

  emptyHint: {
    fontSize: 14,
    color: "#6B657C",
    textAlign: "center",
    lineHeight: 20,
  },
});
