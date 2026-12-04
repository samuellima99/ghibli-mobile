import { Image, Pressable, Text, View, StyleSheet } from "react-native";
import type { Movie } from "../api";
import StarRating from "./StarRating";
import { formatDuration } from "../utils";
import { colors, fonts, radius } from "../theme";

type Props = {
  movie: Movie;
  inMarathon: boolean;
  onPress: () => void;
  onToggleMarathon: () => void;
};

export default function MovieCard({
  movie,
  inMarathon,
  onPress,
  onToggleMarathon,
}: Props) {
  return (
    <View style={styles.card}>
      <Pressable
        style={({ pressed }) => pressed && styles.pressed}
        onPress={onPress}
      >
        <Image source={movie.poster} style={styles.poster} />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {movie.title}
          </Text>
          <Text style={styles.original} numberOfLines={1}>
            {movie.romanisedTitle}
          </Text>
          <Text style={styles.meta}>
            {movie.year} · {formatDuration(movie.runningTime)}
          </Text>
          <StarRating score={movie.score} />
        </View>
      </Pressable>

      <Pressable
        style={[styles.add, inMarathon && styles.added]}
        onPress={onToggleMarathon}
        accessibilityLabel={
          inMarathon ? "Tirar da maratona" : "Adicionar à maratona"
        }
      >
        <Text style={[styles.addText, inMarathon && styles.addedText]}>
          {inMarathon ? "✓" : "+"}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "48%",
    marginBottom: 16,
    borderRadius: radius.lg,
    overflow: "hidden",
    backgroundColor: colors.surface,
  },
  pressed: { opacity: 0.75 },
  poster: {
    width: "100%",
    height: 270,
    backgroundColor: colors.surfaceSoft,
  },
  info: { gap: 2, padding: 12 },
  title: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  original: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.textMuted,
  },
  meta: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textSecondary,
  },
  add: {
    position: "absolute",
    top: 8,
    right: 8,
    alignItems: "center",
    justifyContent: "center",
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(16, 23, 42, 0.85)",
  },
  added: { backgroundColor: colors.primary },
  addText: {
    fontFamily: fonts.bold,
    fontSize: 20,
    lineHeight: 26,
    color: colors.text,
  },
  addedText: { color: colors.onPrimary },
});
