import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Play, BookOpen } from "lucide-react-native";
import { Chapter } from "../data";
import { Colors, Spacing, FontSize, BorderRadius } from "../constants/theme";

interface ChapterRowProps {
  chapter: Chapter;
  heroId: string;
}

export function ChapterRow({ chapter, heroId }: ChapterRowProps) {
  const router = useRouter();
  const totalCards = chapter.cards.length;
  const readCards = 0;
  const progress = readCards / totalCards;

  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() =>
        router.push(`/hero/story?heroId=${heroId}&chapterId=${chapter.id}`)
      }
      style={styles.container}
    >
      <LinearGradient
        colors={[Colors.primary, "#005a33"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <View style={styles.orderBadge}>
            <Text style={styles.orderText}>{chapter.order}</Text>
          </View>
          <View style={styles.playButton}>
            <Play size={16} color={Colors.primary} fill={Colors.primary} />
          </View>
        </View>

        <Text style={styles.title}>{chapter.title}</Text>

        <View style={styles.footer}>
          <View style={styles.progressContainer}>
            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${progress * 100}%` }]}
              />
            </View>
            <Text style={styles.progressText}>
              {readCards}/{totalCards} cards
            </Text>
          </View>
          <View style={styles.cardCount}>
            <BookOpen size={12} color={Colors.accent} />
            <Text style={styles.cardCountText}>{totalCards}</Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
    elevation: 6,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  gradient: {
    padding: Spacing.lg,
    gap: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  orderBadge: {
    width: 32,
    height: 32,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(255,215,0,0.2)",
    borderWidth: 1.5,
    borderColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
  },
  orderText: {
    fontSize: FontSize.sm,
    fontWeight: "800",
    color: Colors.accent,
  },
  playButton: {
    width: 36,
    height: 36,
    borderRadius: BorderRadius.full,
    backgroundColor: Colors.accent,
    justifyContent: "center",
    alignItems: "center",
    paddingLeft: 2,
  },
  title: {
    fontSize: FontSize.lg,
    fontWeight: "700",
    color: Colors.white,
    letterSpacing: 0.3,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: Spacing.md,
  },
  progressContainer: {
    flex: 1,
    gap: 6,
  },
  progressTrack: {
    height: 4,
    backgroundColor: "rgba(255,255,255,0.2)",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.accent,
    borderRadius: 2,
  },
  progressText: {
    fontSize: FontSize.xs,
    color: "rgba(255,255,255,0.7)",
    fontWeight: "500",
  },
  cardCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
  },
  cardCountText: {
    fontSize: FontSize.xs,
    color: Colors.accent,
    fontWeight: "700",
  },
});
