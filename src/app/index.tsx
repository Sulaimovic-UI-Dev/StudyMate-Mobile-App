import { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Path } from "react-native-svg";
import { useRouter } from "expo-router";
import SplashDecoration from "../components/SplashDecoration";
import { COLORS } from "../constants/colors";

function BookLogo({ size = 110 }: { size?: number }) {
  return (
    <Svg width={size} height={size * 0.8} viewBox="0 0 100 80">
      <Path d="M50 18 C38 8 18 8 6 14 L6 58 C18 52 38 52 50 62 Z" fill="#1E88FF" />
      <Path d="M50 18 C62 8 82 8 94 14 L94 58 C82 52 62 52 50 62 Z" fill="#0F5FE0" />
      <Path
        d="M6 58 C18 52 38 52 50 62 C62 52 82 52 94 58 L94 64 C82 58 62 58 50 70 C38 58 18 58 6 64 Z"
        fill="#0A3E9E"
      />
    </Svg>
  );
}

// Splash screen: the first screen of the app. The arrow button opens the Home tab.
export default function SplashScreen() {
  const router = useRouter();
  const fade = useRef(new Animated.Value(0)).current;
  const rise = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(rise, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fade, rise]);

  const goHome = () => router.replace("/home");

  return (
    <LinearGradient colors={[COLORS.gradientTop, COLORS.gradientBottom]} style={styles.container}>
      <SplashDecoration />
      <SafeAreaView style={styles.safe}>
        <Animated.View style={[styles.center, { opacity: fade, transform: [{ translateY: rise }] }]}>
          <BookLogo />
          <Text style={styles.title}>
            Study<Text style={styles.titleAccent}>Mate</Text>
          </Text>
          <View style={styles.underline} />
        </Animated.View>

        <Pressable
          onPress={goHome}
          style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]}
          accessibilityRole="button"
          accessibilityLabel="Get started"
        >
          <Ionicons name="arrow-forward" size={26} color={COLORS.white} />
        </Pressable>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  safe: { flex: 1, alignItems: "center", justifyContent: "space-between", paddingBottom: 40 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", paddingTop: 60 },
  title: {
    marginTop: 16,
    fontSize: 42,
    fontWeight: "800",
    color: COLORS.navy,
    letterSpacing: -0.5,
  },
  titleAccent: { color: COLORS.blue },
  underline: {
    marginTop: 14,
    width: 90,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.blue,
  },
  button: {
    width: 150,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.deepBlue,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.deepBlue,
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
