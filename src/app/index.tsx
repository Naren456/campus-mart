
import { useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Animated,
  Easing,
  useWindowDimensions,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import Svg, { Path, Circle } from "react-native-svg";
import { useRouter } from "expo-router";

const PURPLE = "#6D28D9";
const BACKGROUND = "#6D28D9";
const WHITE = "#FFFFFF";

const AnimatedPath = Animated.createAnimatedComponent(Path);

export default function SplashScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();

  // Responsive logo size
  const logoSize = Math.min(width * 0.48, 190);

  // Animation values
  const bagOpacity = useRef(new Animated.Value(0)).current;
  const bagScale = useRef(new Animated.Value(0.85)).current;
  const smileProgress = useRef(new Animated.Value(150)).current;
  const eyesOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.sequence([
      // 1. Bag appears
      Animated.parallel([
        Animated.timing(bagOpacity, {
          toValue: 1,
          duration: 650,
          easing: Easing.out(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.spring(bagScale, {
          toValue: 1,
          friction: 6,
          tension: 65,
          useNativeDriver: true,
        }),
      ]),

      // 2. Smile draws
      Animated.timing(smileProgress, {
        toValue: 0,
        duration: 1100,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: false,
      }),

      // 3. Eyes appear
      Animated.timing(eyesOpacity, {
        toValue: 1,
        duration: 350,
        useNativeDriver: true,
      }),

      // 4. Hold logo
      Animated.delay(1000),
    ]);

    animation.start(({ finished }) => {
      if (finished) {
        router.replace("/(tabs)");
      }
    });

    return () => animation.stop();
  }, []);

  return (
    <View style={styles.screen}>
      <SafeAreaView
        style={styles.safeArea}
        edges={["top", "bottom"]}
      >
        <View style={styles.content}>
          <Animated.View
            style={[
              styles.logoContainer,
              {
                opacity: bagOpacity,
                transform: [{ scale: bagScale }],
              },
            ]}
          >
            <Svg
              width={logoSize}
              height={logoSize}
              viewBox="0 0 240 240"
            >
              {/* Shopping bag */}
              <Path
                d="
                  M 45 75
                  Q 47 63 60 63
                  L 180 63
                  Q 193 63 195 75
                  L 218 188
                  Q 220 205 203 205
                  L 37 205
                  Q 20 205 22 188
                  Z
                "
                fill={WHITE}
              />

              {/* Handle */}
              <Path
                d="M 70 65 C 70 18 170 18 170 65"
                stroke={WHITE}
                strokeWidth={13}
                fill="none"
                strokeLinecap="round"
              />

              {/* Purple animated smile */}
              <AnimatedPath
                d="M 75 105 C 78 175 162 175 165 105"
                stroke={PURPLE}
                strokeWidth={12}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={150}
                strokeDashoffset={smileProgress}
              />

              {/* Left eye */}
              <Circle
                cx={75}
                cy={105}
                r={12}
                fill={PURPLE}
                opacity={eyesOpacity}
              />

              {/* Right eye */}
              <Circle
                cx={165}
                cy={105}
                r={12}
                fill={PURPLE}
                opacity={eyesOpacity}
              />
            </Svg>
          </Animated.View>
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BACKGROUND,
  },

  safeArea: {
    flex: 1,
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  logoContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});
