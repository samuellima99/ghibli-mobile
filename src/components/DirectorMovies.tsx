import { Image, Pressable, ScrollView, Text, StyleSheet } from "react-native";
import type { Movie } from "../api";
import { colors, fonts, radius } from "../theme";

type Props = {
  movies: Movie[];
  current: Movie;
  onSelect: (id: string) => void;
};

// TODO Questão 06
export default function DirectorMovies({ movies, current, onSelect }: Props) {
  const otherMovies = movies.filter(
    (movie) =>
      movie.director === current.director && movie.id !== current.id,
  );

  if (otherMovies.length === 0) {
    return (
      <Text style={styles.empty}>
        Nenhum outro filme de {current.director}.
      </Text>
    );
  }

  return (    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
    >
      {otherMovies.map((movie) => (
        <Pressable
          key={movie.id}
          style={styles.item}
          onPress={() => onSelect(movie.id)}
        >
          <Image source={movie.poster} style={styles.poster} />
          <Text style={styles.title}>{movie.title}</Text>
          <Text style={styles.year}>{movie.year}</Text>
        </Pressable>
      ))}
    </ScrollView>);
}

const styles = StyleSheet.create({
  list: { gap: 12, paddingBottom: 8 },
  item: { width: 110 },
  poster: {
    width: 110,
    height: 165,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSoft,
  },
  title: {
    marginTop: 8,
    fontFamily: fonts.semibold,
    fontSize: 13,
    lineHeight: 17,
    color: colors.text,
  },
  year: { fontFamily: fonts.regular, fontSize: 12, color: colors.textMuted },
  empty: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
});
