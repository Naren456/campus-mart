
import { View, Text, StyleSheet } from "react-native";
import { COLORS, FONTS } from "@/constants";

export default function HomeHero() {
  return (
    <View style={styles.hero}>
      <Text style={styles.heroTitle}>
        Everything you need{"\n"}on campus ✨
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: 16,
    marginTop: 19,
    marginBottom: 13,
  },
  heroTitle: {
    fontFamily: FONTS.extraBold,
    fontSize: 24,
    lineHeight: 30,
    color: COLORS.textPrimary,
    letterSpacing: -0.8,
    fontWeight: "900",
  },
});
