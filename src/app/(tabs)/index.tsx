
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Image } from "expo-image";

import HomeHeader from "@/components/home/HomeHeader";
import HomeHero from "@/components/home/HomeHero";
import SearchBar from "@/components/home/SearchBar";
import CategorySection from "@/components/home/CategorySection";
import PromoCarousel from "@/components/PromoCarousel";

import { CATEGORIES } from "@/data/categories";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function Home() {
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const { width } = useWindowDimensions();

  // Responsive grid
  const columns = width >= 600 ? 4 : 3;
  const gap = 10;
  const padding = 16;

  const cardWidth =
    (width - padding * 2 - gap * (columns - 1)) / columns;

  // Navigation
  const handleCategoryPress = (id: string) => {
    router.push({
      pathname: "/category/[id]",
      params: { id },
    });
  };

  const handleSeeAll = () => {
    router.push("/categories");
  };

  return (
    <View style={styles.container}>
      {/* Background image */}
      <Image
        source={require("@/assets/backgrounds/home_bg.png")}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
        cachePolicy="memory-disk"
      />

      {/* White overlay to lighten background */}
      <View
        pointerEvents="none"
        style={styles.lightOverlay}
      />

      <SafeAreaView style={styles.safeArea} edges={["top"]}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* HEADER */}
          <HomeHeader />

          {/* HERO */}
          <HomeHero />

          {/* SEARCH */}
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
          />

          {/* SEARCH PREVIEW */}
          {searchQuery.trim().length > 0 && (
            <View style={styles.searchPreview}>
              <Text style={styles.searchPreviewText}>
                Searching for: {searchQuery}
              </Text>
            </View>
          )}

          {/* PROMOTIONS */}
          {searchQuery.trim().length === 0 && (
            <PromoCarousel />
          )}

          {/* CATEGORIES */}
          <CategorySection
            categories={CATEGORIES}
            cardWidth={cardWidth}
            onSeeAll={handleSeeAll}
            onCategoryPress={handleCategoryPress}
          />
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  lightOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: "rgba(255, 255, 255,0.4)"
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 115,
  },

  searchPreview: {
    marginHorizontal: 16,
    marginTop: 4,
    marginBottom: 8,
  },

  searchPreviewText: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.sm,
    color: COLORS.primaryDark,
  },
});
