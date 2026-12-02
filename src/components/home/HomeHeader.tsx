
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS, FONTS, FONT_SIZE } from "@/constants";

export default function HomeHeader() {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.brandContainer}>
          <View style={styles.logo}>
            <Ionicons
              name="bag-handle"
              size={21}
              color={COLORS.textWhite}
            />
          </View>

          <Text style={styles.brandText}>
            Campus<Text style={styles.brandHighlight}>Mart</Text>
          </Text>
          <Text style={styles.tagline}>Ready for your next class</Text>
        </View>

        <TouchableOpacity
          style={styles.notificationButton}
          onPress={() => {}}
          activeOpacity={0.7}
        >
          <Ionicons
            name="notifications-outline"
            size={23}
            color={COLORS.textPrimary}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.locationBadge}>
        <Ionicons
          name="location"
          size={13}
          color={COLORS.primary}
        />
        <Text style={styles.locationText}>Main Campus</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 20,
    paddingTop: 15,
  },
  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
  },
  logo: {
    width: 33,
    height: 33,
    borderRadius: 10,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  brandText: {
    fontFamily: FONTS.black,
    fontSize: 23,
    color: COLORS.textPrimary,
    letterSpacing: -1,
    fontWeight: "900",
    includeFontPadding: false,
  },
  brandHighlight: {
    color: COLORS.primary,
  },
  tagline: {
    fontFamily: FONTS.medium,
    fontSize: FONT_SIZE.xs + 1,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  notificationButton: {
    padding: 5,
  },
  locationBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 14,
  },
  locationText: {
    fontFamily: FONTS.semiBold,
    color: "#38245C",
    fontSize: FONT_SIZE.xs + 1,
    fontWeight:900,
  },
});
