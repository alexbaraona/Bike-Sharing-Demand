import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { ChevronRight } from "lucide-react-native";
import { Hero } from "../data";
import { Colors, Spacing, FontSize, BorderRadius } from "../constants/theme";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const CARD_HEIGHT = SCREEN_WIDTH * 0.65;

interface HeroCardProps {
  hero: Hero;
}

export function HeroCard({ hero }: HeroCardProps) {
  const router = useRouter();

  const totalCards = hero.chapters.reduce(
    (sum, ch) => sum + ch.cards.length,
    0
  );

  return (
    <TouchableOpacity
      activeOpacity={0.9}
      onPress={() => router.push(`/hero/${hero.id}`)}
      style={styles.container}
    >
      <ImageBackground
        source={{ uri: hero.avatarUri }}
        style={styles.image}
        imageStyle={styles.imageStyle}
        resizeMode="cover"
      >
        <LinearGradient
          colors={["transparent", "rgba(0,66,37,0.5)", "rgba(0,66,37,0.92)"]}
          locations={[0.25, 0.55, 1]}
          style={styles.gradient}
        >
          <View style={styles.content}>
            <View style={styles.textBlock}>
              <Text style={styles.name}>{hero.name}</Text>
              <Text style={styles.tagline}>{hero.tagline}</Text>
            </View>
            <View style={styles.meta}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  {hero.chapters.length} Chapters · {totalCards} Cards
                </Text>
              </View>
              <View style={styles.arrowCircle}>
                <ChevronRight size={20} color={Colors.primary} />
              </View>
            </View>
          </View>
        </LinearGradient>
      </ImageBackground>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
    elevation: 8,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
  },
  image: {
    width: "100%",
    height: CARD_HEIGHT,
  },
  imageStyle: {
    borderRadius: BorderRadius.xl,
  },
  gradient: {
    flex: 1,
    justifyContent: "flex-end",
    padding: Spacing.lg,
  },
  content: {
    gap: Spacing.sm,
  },
  textBlock: {
    gap: 4,
  },
  name: {
    fontSize: FontSize.xxl,
    fontWeight: "800",
    color: Colors.white,
    letterSpacing: 0.5,
  },
  tagline: {
    fontSize: FontSize.md,
    color: Colors.accent,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  meta: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.xs,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
  },
  badgeText: {
    fontSize: FontSize.xs,
    color: Colors.white,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  arrowCircle: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
});
