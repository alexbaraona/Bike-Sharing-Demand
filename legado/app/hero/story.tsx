import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Dimensions,
  Animated,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { X, ChevronLeft, ChevronRight, Trophy } from "lucide-react-native";
import { heroes } from "../../data";
import { Colors, Spacing, FontSize, BorderRadius } from "../../constants/theme";

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get("window");

export default function StoryScreen() {
  const { heroId, chapterId } = useLocalSearchParams<{
    heroId: string;
    chapterId: string;
  }>();
  const router = useRouter();

  const hero = heroes.find((h) => h.id === heroId);
  const chapter = hero?.chapters.find((c) => c.id === chapterId);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showComplete, setShowComplete] = useState(false);

  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const completeScale = useRef(new Animated.Value(0.8)).current;
  const completeOpacity = useRef(new Animated.Value(0)).current;

  if (!hero || !chapter) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Content not found</Text>
      </View>
    );
  }

  const cards = chapter.cards;
  const totalCards = cards.length;
  const currentCard = cards[currentIndex];

  const animateTransition = (direction: "left" | "right") => {
    const toValue = direction === "right" ? -SCREEN_WIDTH * 0.3 : SCREEN_WIDTH * 0.3;
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 0, duration: 150, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue, duration: 150, useNativeDriver: true }),
    ]).start(() => {
      if (direction === "right") {
        if (currentIndex < totalCards - 1) {
          setCurrentIndex((prev) => prev + 1);
        } else {
          setShowComplete(true);
          Animated.parallel([
            Animated.spring(completeScale, { toValue: 1, friction: 5, useNativeDriver: true }),
            Animated.timing(completeOpacity, { toValue: 1, duration: 400, useNativeDriver: true }),
          ]).start();
        }
      } else {
        if (currentIndex > 0) {
          setCurrentIndex((prev) => prev - 1);
        }
      }
      slideAnim.setValue(direction === "right" ? SCREEN_WIDTH * 0.3 : -SCREEN_WIDTH * 0.3);
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 200, useNativeDriver: true }),
        Animated.timing(slideAnim, { toValue: 0, duration: 200, useNativeDriver: true }),
      ]).start();
    });
  };

  const goNext = () => animateTransition("right");
  const goPrev = () => {
    if (currentIndex > 0) animateTransition("left");
  };

  if (showComplete) {
    return (
      <LinearGradient
        colors={[Colors.primary, "#005a33", Colors.secondary]}
        style={styles.completeContainer}
      >
        <Animated.View
          style={[
            styles.completeContent,
            { transform: [{ scale: completeScale }], opacity: completeOpacity },
          ]}
        >
          <View style={styles.trophyCircle}>
            <Trophy size={48} color={Colors.primary} />
          </View>
          <Text style={styles.completeTitle}>Chapter Complete!</Text>
          <Text style={styles.completeSubtitle}>
            You finished "{chapter.title}"
          </Text>
          <Text style={styles.completeHero}>{hero.name}</Text>

          <TouchableOpacity
            style={styles.rewardButton}
            onPress={() => router.back()}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[Colors.accent, "#FFC107"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.rewardGradient}
            >
              <Trophy size={18} color={Colors.primary} />
              <Text style={styles.rewardText}>Claim Reward</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.backLink}
            onPress={() => router.back()}
          >
            <Text style={styles.backLinkText}>Back to Timeline</Text>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity
          style={styles.closeButton}
          onPress={() => router.back()}
        >
          <X size={20} color={Colors.white} />
        </TouchableOpacity>
        <View style={styles.progressBarContainer}>
          {cards.map((_, i) => (
            <View
              key={i}
              style={[
                styles.progressSegment,
                i <= currentIndex && styles.progressSegmentActive,
              ]}
            />
          ))}
        </View>
        <Text style={styles.progressLabel}>
          {currentIndex + 1}/{totalCards}
        </Text>
      </View>

      <Animated.View
        style={[
          styles.cardContainer,
          { opacity: fadeAnim, transform: [{ translateX: slideAnim }] },
        ]}
      >
        <View style={styles.storyCard}>
          <Image
            source={{ uri: currentCard.imageUri }}
            style={styles.cardImage}
            resizeMode="cover"
          />
          <LinearGradient
            colors={["transparent", "rgba(0,0,0,0.3)"]}
            style={styles.imageOverlay}
          />
          <View style={styles.cardTextBlock}>
            <View style={styles.cardTitleRow}>
              <View style={styles.cardIndexBadge}>
                <Text style={styles.cardIndexText}>{currentIndex + 1}</Text>
              </View>
              <Text style={styles.cardTitle}>{currentCard.title}</Text>
            </View>
            <Text style={styles.cardText}>{currentCard.text}</Text>
          </View>
        </View>
      </Animated.View>

      <View style={styles.navRow}>
        <TouchableOpacity
          style={[styles.navButton, currentIndex === 0 && styles.navButtonDisabled]}
          onPress={goPrev}
          disabled={currentIndex === 0}
          activeOpacity={0.8}
        >
          <ChevronLeft
            size={24}
            color={currentIndex === 0 ? "rgba(255,255,255,0.3)" : Colors.white}
          />
        </TouchableOpacity>

        <Text style={styles.navHint}>Tap to navigate</Text>

        <TouchableOpacity
          style={styles.navButton}
          onPress={goNext}
          activeOpacity={0.8}
        >
          <ChevronRight size={24} color={Colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.backgroundDark,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.backgroundDark,
  },
  errorText: {
    fontSize: FontSize.lg,
    color: Colors.white,
  },

  topBar: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: 56,
    paddingBottom: Spacing.sm,
    gap: Spacing.sm,
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  progressBarContainer: {
    flex: 1,
    flexDirection: "row",
    gap: 4,
    height: 3,
  },
  progressSegment: {
    flex: 1,
    height: 3,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.2)",
  },
  progressSegmentActive: {
    backgroundColor: Colors.accent,
  },
  progressLabel: {
    fontSize: FontSize.xs,
    fontWeight: "700",
    color: "rgba(255,255,255,0.6)",
    minWidth: 30,
    textAlign: "right",
  },

  cardContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  storyCard: {
    flex: 1,
    borderRadius: BorderRadius.xxl,
    overflow: "hidden",
    backgroundColor: Colors.cardBg,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
  },
  cardImage: {
    width: "100%",
    height: "58%",
  },
  imageOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "58%",
  },
  cardTextBlock: {
    flex: 1,
    padding: Spacing.lg,
    gap: Spacing.md,
    justifyContent: "center",
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm + 2,
  },
  cardIndexBadge: {
    width: 28,
    height: 28,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },
  cardIndexText: {
    fontSize: FontSize.xs,
    fontWeight: "800",
    color: Colors.white,
  },
  cardTitle: {
    fontSize: FontSize.xl,
    fontWeight: "800",
    color: Colors.text,
    flex: 1,
  },
  cardText: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    lineHeight: 24,
    fontWeight: "400",
  },

  navRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    paddingBottom: 44,
    paddingTop: Spacing.sm,
  },
  navButton: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(255,255,255,0.1)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  navButtonDisabled: {
    opacity: 0.4,
  },
  navHint: {
    fontSize: FontSize.xs,
    color: "rgba(255,255,255,0.35)",
    fontWeight: "500",
    letterSpacing: 0.5,
  },

  completeContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  completeContent: {
    alignItems: "center",
    gap: Spacing.md,
  },
  trophyCircle: {
    width: 96,
    height: 96,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  completeTitle: {
    fontSize: FontSize.hero,
    fontWeight: "900",
    color: Colors.white,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  completeSubtitle: {
    fontSize: FontSize.md,
    color: "rgba(255,255,255,0.7)",
    textAlign: "center",
  },
  completeHero: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.accent,
    textAlign: "center",
    marginBottom: Spacing.lg,
  },
  rewardButton: {
    borderRadius: BorderRadius.full,
    overflow: "hidden",
    elevation: 6,
    shadowColor: Colors.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  rewardGradient: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  rewardText: {
    fontSize: FontSize.lg,
    fontWeight: "800",
    color: Colors.primary,
    letterSpacing: 0.5,
  },
  backLink: {
    marginTop: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  backLinkText: {
    fontSize: FontSize.sm,
    color: "rgba(255,255,255,0.5)",
    fontWeight: "500",
  },
});
