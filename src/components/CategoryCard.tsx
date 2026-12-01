import { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  Pressable,
} from "react-native";
import { Category } from "@/data/categories";

type Props = {
  category: Category;
  onPress: (category: Category) => void;
  width?: number;
};

export default function CategoryCard({ category, onPress }: Props) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <Pressable
      style={[styles.card, width && { width }]}
      onPress={() => onPress(category)}
      accessibilityLabel={category.name}
      role="button"
    >
      {imageFailed ? (
        <View style={styles.fallback}>
          <Text style={styles.fallbackText}>📦</Text>
        </View>
      ) : (
        <Image
          source={{ uri: category.image }}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      )}
      <Text style={styles.name} numberOfLines={2}>
        {category.name}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E4DFF7",
    borderRadius: 14,
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    gap: 8,
  },
  image: {
    width: 92,
    height: 92,
    borderRadius: 10,
    backgroundColor: "#F3EEFB",
  },
  fallback: {
    width: 92,
    height: 92,
    borderRadius: 10,
    backgroundColor: "#E4DFF7",
    alignItems: "center",
    justifyContent: "center",
  },
  fallbackText: {
    fontSize: 34,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F1B33",
    textAlign: "center",
    lineHeight: 20,
  },
});
