import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ArrowLeft, BookOpen } from "lucide-react-native";
import { heroes } from "../../data";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";
import { ChapterRow } from "../../components/ChapterRow";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const HERO_IMAGE_HEIGHT = SCREEN_WIDTH * 0.85;

export default function HeroDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const hero = heroes.find((h) => h.id === id);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  if (!hero) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Hero not found</Text>
      </View>
    );
  }

  const totalCards = hero.chapters.reduce(
    (sum, ch) => sum + ch.cards.length,
    0
  );

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        bounces={false}
        contentContainerStyle={{ paddingBottom: Spacing.xxl }}
      >
        <ImageBackground
          source={{ uri: hero.avatarUri }}
          style={styles.heroImage}
          resizeMode="cover"
        >
          <LinearGradient
            colors={[
              "rgba(0,0,0,0.3)",
              "transparent",
              "rgba(0,66,37,0.7)",
              Colors.backgroundLight,
            ]}
            locations={[0, 0.3, 0.75, 1]}
            style={styles.heroGradient}
          >
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <ArrowLeft size={22} color={Colors.white} />
            </TouchableOpacity>

            <View style={styles.heroInfo}>
              <Text style={styles.heroName}>{hero.name}</Text>
              <Text style={styles.heroTagline}>{hero.tagline}</Text>
              <View style={styles.statsRow}>
                <View style={styles.statBadge}>
                  <BookOpen size={14} color={Colors.accent} />
                  <Text style={styles.statText}>
                    {hero.chapters.length} Chapters
                  </Text>
                </View>
                <View style={styles.statDot} />
                <Text style={styles.statTextWhite}>
                  {totalCards} Cards
                </Text>
              </View>
            </View>
          </LinearGradient>
        </ImageBackground>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>The Timeline</Text>
          <View style={styles.sectionLine} />
        </View>

        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
            paddingHorizontal: Spacing.lg,
            gap: Spacing.md,
          }}
        >
          {hero.chapters.map((chapter) => (
            <ChapterRow
              key={chapter.id}
              chapter={chapter}
              heroId={hero.id}
            />
          ))}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundLight,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorText: {
    fontSize: FontSize.lg,
    color: Colors.text,
  },
  heroImage: {
    width: SCREEN_WIDTH,
    height: HERO_IMAGE_HEIGHT,
  },
  heroGradient: {
    flex: 1,
    justifyContent: "space-between",
    paddingTop: 54,
    paddingBottom: Spacing.lg,
    paddingHorizontal: Spacing.lg,
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(0,0,0,0.35)",
    justifyContent: "center",
    alignItems: "center",
  },
  heroInfo: {
    gap: 6,
  },
  heroName: {
    fontSize: FontSize.hero,
    fontWeight: "900",
    color: Colors.white,
    letterSpacing: 0.5,
  },
  heroTagline: {
    fontSize: FontSize.lg,
    fontWeight: "600",
    color: Colors.accent,
    letterSpacing: 0.3,
  },
  statsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  statBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255,255,255,0.15)",
    paddingHorizontal: Spacing.sm + 4,
    paddingVertical: Spacing.xs + 2,
    borderRadius: BorderRadius.full,
  },
  statText: {
    fontSize: FontSize.xs,
    color: Colors.accent,
    fontWeight: "700",
  },
  statDot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.5)",
  },
  statTextWhite: {
    fontSize: FontSize.xs,
    color: Colors.white,
    fontWeight: "600",
  },
  sectionHeader: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: "800",
    color: Colors.text,
    letterSpacing: 0.3,
  },
  sectionLine: {
    width: 40,
    height: 3,
    backgroundColor: Colors.accent,
    borderRadius: 2,
    marginTop: Spacing.xs,
  },
});
