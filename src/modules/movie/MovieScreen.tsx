import {
  View,
  Text,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
} from "react-native";
import type { Movie } from "../../api";
import DirectorMovies from "../../components/DirectorMovies";
import Loading from "../../components/Loading";
import StarRating from "../../components/StarRating";
import { formatDuration } from "../../utils";
import { colors, fonts, radius, TOP_SPACE } from "../../theme";
import { useMovieViewModel } from "./useMovieViewModel";
import { useState } from "react";
 
type Props = {
  id: string;
  inMarathon: boolean;
  onToggleMarathon: (movie: Movie) => void;
  onSelect: (id: string) => void;
  onBack: () => void;
};

export default function MovieScreen({
  id,
  inMarathon,
  onToggleMarathon,
  onSelect,
  onBack,
}: Props) {
  const {
    movie,
    characters,
    movies,
    previousMovie,
    nextMovie,
    loading,
    error,
  } = useMovieViewModel(id);

  if (loading) {
    return <Loading text="Carregando filme..." />;
  }

  if (error || !movie) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.backLink} onPress={onBack}>
          <Text style={styles.backLinkText}>← Voltar para a lista</Text>
        </Pressable>
      </View>
    );
  }
console.log(id);

  return (
   <ScrollView style={styles.screen} showsVerticalScrollIndicator={false} key={id}>
      <Image source={movie.banner} style={styles.banner} />
      <Pressable
        style={styles.backButton}
        onPress={onBack}
        accessibilityLabel="Voltar"
      >
        <Text style={styles.backText}>←</Text>
      </Pressable>

      <View style={styles.body}>
        <View style={styles.top}>
          <Image source={movie.poster} style={styles.poster} />
          <View style={styles.topText}>
            <Text style={styles.title}>{movie.title}</Text>
            <Text style={styles.original}>{movie.romanisedTitle}</Text>
            <StarRating score={movie.score} />
          </View>
        </View>

        <Pressable
          style={[styles.marathon, inMarathon && styles.marathonOn]}
          onPress={() => onToggleMarathon(movie)}
        >
          <Text
            style={[styles.marathonText, inMarathon && styles.marathonTextOn]}
          >
            {inMarathon ? "✓ Na minha maratona" : "+ Adicionar à "}
          </Text>
        </Pressable>

        <Text style={styles.facts}>
          {movie.year} · {formatDuration(movie.runningTime)}
        </Text>
        <Text style={styles.facts}>Direção: {movie.director}</Text>
        <Text style={styles.facts}>Produção: {movie.producer}</Text>

        <Text style={styles.section}>Sinopse</Text>
        <Text style={styles.description}>{movie.description}</Text>

        <Text style={styles.section}>Personagens ({characters.length})</Text>
        {characters.length === 0 ? (
          <Text style={styles.muted}>
            A API não tem os personagens deste filme.
          </Text>
        ) : (
          <View style={styles.characters}>
            
            {characters.map((character) => (
              <View key={character.id} style={styles.character}>
                <Text style={styles.characterText}>{character.name}</Text>
              </View>
            ))}
          </View>
        )}
   
        <Text style={styles.section}>Do mesmo diretor</Text>
        <DirectorMovies movies={movies} current={movie} onSelect={onSelect} />

        <View style={styles.nav}>
          {previousMovie ? (
            <Pressable
              style={styles.navButton}
              onPress={() => onSelect(previousMovie.id)}
            >
              <Text style={styles.navLabel}>← Anterior</Text>
              <Text style={styles.navTitle}>{previousMovie.title}</Text>
            </Pressable>
          ) : null}
          {nextMovie ? (
            <Pressable
              style={[styles.navButton, styles.navNext]}
              onPress={() => onSelect(nextMovie.id)}
            >
              <Text style={styles.navLabel}>Próximo →</Text>
              <Text style={[styles.navTitle, styles.navTitleNext]}>
                {nextMovie.title}
              </Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    padding: 32,
  },
  errorText: {
    fontFamily: fonts.bold,
    fontSize: 18,
    textAlign: "center",
    color: colors.danger,
  },
  backLink: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
  },
  backLinkText: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    color: colors.primary,
  },
  banner: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: colors.surfaceSoft,
  },
  backButton: {
    position: "absolute",
    top: TOP_SPACE - 8,
    left: 16,
    alignItems: "center",
    justifyContent: "center",
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(16, 23, 42, 0.85)",
  },
  backText: { fontFamily: fonts.bold, fontSize: 20, color: colors.text },
  body: { paddingHorizontal: 20, paddingBottom: 40 },
  top: { flexDirection: "row", gap: 16 },
  poster: {
    width: 110,
    height: 165,
    marginTop: -40,
    borderWidth: 3,
    borderColor: colors.background,
    borderRadius: radius.md,
    backgroundColor: colors.surfaceSoft,
  },
  topText: { flex: 1, gap: 4, paddingTop: 14 },
  title: {
    fontFamily: fonts.extrabold,
    fontSize: 22,
    lineHeight: 28,
    letterSpacing: -0.3,
    color: colors.text,
  },
  original: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.textMuted,
  },
  marathon: {
    alignItems: "center",
    marginTop: 18,
    marginBottom: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: radius.pill,
  },
  marathonOn: { backgroundColor: colors.primary },
  marathonText: { fontFamily: fonts.bold, fontSize: 15, color: colors.primary },
  marathonTextOn: { color: colors.onPrimary },
  facts: {
    fontFamily: fonts.medium,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  section: {
    marginTop: 26,
    marginBottom: 10,
    fontFamily: fonts.bold,
    fontSize: 17,
    color: colors.text,
  },
  description: {
    fontFamily: fonts.regular,
    fontSize: 14,
    lineHeight: 22,
    color: colors.textSecondary,
  },
  muted: { fontFamily: fonts.regular, fontSize: 14, color: colors.textMuted },
  characters: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  character: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSoft,
  },
  characterText: { fontFamily: fonts.medium, fontSize: 13, color: colors.text },
  nav: { flexDirection: "row", gap: 12, marginTop: 30 },
  navButton: {
    flex: 1,
    gap: 2,
    padding: 14,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  navNext: { alignItems: "flex-end" },
  navLabel: {
    fontFamily: fonts.medium,
    fontSize: 12,
    color: colors.textMuted,
  },
  navTitle: { fontFamily: fonts.semibold, fontSize: 13, color: colors.text },
  navTitleNext: { textAlign: "right" },
});
