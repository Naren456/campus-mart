
import {
  Alert,
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from "react-native";

import { FONTS } from "@/constants";
import { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({
  product,
  onAdd,
}: ProductCardProps) {
  const handleAdd = () => {
    Alert.alert(
      "Added to cart",
      `${product.name} (${product.quantity}) — cart is coming soon`,
      [{ text: "OK" }]
    );
    onAdd(product);
  };

  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.productImage}
          resizeMode="contain"
        />
      </View>

      <View style={styles.details}>
        <Text style={styles.productName} numberOfLines={2}>
          {product.name}
        </Text>

        <Text style={styles.quantity}>
          {product.quantity}
        </Text>

        <Text style={styles.price}>
          ₹{product.price}
        </Text>

        <Pressable
          style={styles.addButton}
          onPress={handleAdd}
        >
          <Text style={styles.addButtonText}>ADD</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#F0ECF6",
    shadowColor: "#37234D",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 7,
    elevation: 3,
  },

  imageContainer: {
    height: 165,
    backgroundColor: "#F7F5FA",
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
    borderRadius: 14,
  },

  productImage: {
    width: "92%",
    height: "92%",
  },

  details: {
    paddingHorizontal: 10,
    paddingTop: 4,
    paddingBottom: 12,
  },

  productName: {
    fontFamily: FONTS.semiBold,
    fontSize: 14,
    lineHeight: 19,
    color: "#17152F",
  },

  quantity: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: "#6B657C",
    marginTop: 3,
  },

  price: {
    fontFamily: FONTS.black,
    fontSize: 17,
    color: "#17152F",
    marginTop: 3,
  },

  addButton: {
    marginTop: 10,
    backgroundColor: "#6D28D9",
    borderRadius: 10,
    paddingVertical: 7,
    alignItems: "center",
  },

  addButtonText: {
    fontFamily: FONTS.bold,
    fontSize: 14,
    color: "#FFFFFF",
  },
});
