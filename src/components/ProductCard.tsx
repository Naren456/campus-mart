import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
  TouchableOpacity,
} from "react-native";
import { Product } from "@/data/products";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <View style={styles.card}>
      <View style={styles.imageWrapper}>
        {imageFailed ? (
          <View style={styles.fallback}>
            <Text style={styles.fallbackText}>📦</Text>
          </View>
        ) : (
          <Image
            source={{ uri: product.image }}
            style={styles.image}
            onError={() => setImageFailed(true)}
          />
        )}
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={styles.quantity}>{product.quantity}</Text>
      <Text style={styles.price}>₹{product.price}</Text>
      <TouchableOpacity
        style={styles.addButton}
        onPress={() => onAdd(product)}
        accessibilityLabel={`Add ${product.name} to cart`}
      >
        <Text style={styles.addText}>ADD</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4DFF7",
    borderRadius: 14,
    padding: 12,
    gap: 8,
    alignItems: "center",
  },
  imageWrapper: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: "#F3EEFB",
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 12,
  },
  fallback: {
    width: 120,
    height: 120,
    borderRadius: 12,
    backgroundColor: "#E4DFF7",
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackText: {
    fontSize: 40,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F1B33",
    textAlign: "center",
    lineHeight: 20,
  },
  quantity: {
    fontSize: 12,
    color: "#6B657C",
    textAlign: "center",
  },
  price: {
    fontSize: 16,
    fontWeight: "800",
    color: "#1F1B33",
    marginTop: 4,
  },
  addButton: {
    marginTop: 6,
    backgroundColor: "#5B21B6",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  addText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#FFFFFF",
  },
});
