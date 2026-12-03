import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  FlatList,
  StyleSheet,
} from "react-native";
import type { Movie } from "../../api";
import FilmReel from "../../components/FilmReel";
import Loading from "../../components/Loading";
import MovieCard from "../../components/MovieCard";
import { colors, fonts, radius, TOP_SPACE } from "../../theme";
import { useMoviesViewModel } from "./useMoviesViewModel";

type Props = {
  isInMarathon: (id: string) => boolean;
  onToggleMarathon: (movie: Movie) => void;
  onSelect: (id: string) => void;
};

export default function MoviesScreen({
  isInMarathon,
  onToggleMarathon,
  onSelect,
}: Props) {
  const {
    search,
    setSearch,
    director,
    setDirector,
    directors,
    filteredMovies,
    loading,
    error,
    retry,
  } = useMoviesViewModel();

  if (loading) {
    return <Loading text="Carregando filmes..." />;
  }

 
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.logo}>
          <FilmReel size={34} />
          <Text style={styles.logoText}>Maratona Ghibli</Text>
        </View>
        <Text style={styles.count}>
          <Text style={styles.countNumber}>{filteredMovies.length}</Text>{" "}
          {filteredMovies.length === 1 ? "filme" : "filmes"}
        </Text>
      </View>
     

      <TextInput
        style={styles.input}
        placeholder="Buscar pelo título"
        placeholderTextColor={colors.textMuted}
         onChangeText={setSearch}
        value={search}
       
        autoCorrect={false}
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.chips}
        contentContainerStyle={styles.chipsContent}
        keyboardShouldPersistTaps="handled"
      >
        
        {["", ...directors].map((item) => (
           
         
          <Pressable
            key={item}
            style={[styles.chip, director === item && styles.chipActive]}
            onPress={() => setDirector(item)}
          >
    
            <Text
              style={[
                styles.chipText,
                director === item && styles.chipTextActive,
              ]}
            >
              {item === "" ? "Todos" : item}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable style={styles.retryButton} onPress={retry}>
            <Text style={styles.retryText}>Tentar de novo</Text>
          </Pressable>
        </View>
      ) : (
        <FlatList
          data={filteredMovies}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <MovieCard
              movie={item}
              inMarathon={isInMarathon(item.id)}
              onPress={() => onSelect(item.id)}
              onToggleMarathon={() => onToggleMarathon(item)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <FilmReel size={56} color={colors.border} />
              <Text style={styles.emptyText}>Nenhum filme encontrado.</Text>
            </View>
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, paddingTop: TOP_SPACE },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginHorizontal: 20,
    marginBottom: 14,
  },
  logo: { flexDirection: "row", alignItems: "center", gap: 10 },
  logoText: {
    fontFamily: fonts.extrabold,
    fontSize: 22,
    letterSpacing: -0.5,
    color: colors.text,
  },
  count: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.textSecondary,
  },
  countNumber: { fontFamily: fonts.bold, fontSize: 18, color: colors.text },
  input: {
    flexShrink: 0,
    height: 50,
    marginHorizontal: 20,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    fontFamily: fonts.regular,
    fontSize: 15,
    color: colors.text,
  },
  chips: { flexGrow: 0, flexShrink: 0, marginVertical: 14 },
  chipsContent: { gap: 8, paddingHorizontal: 20 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.pill,
  },
  chipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
  chipText: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSecondary,
  },
  chipTextActive: { fontFamily: fonts.bold, color: colors.onPrimary },
  errorBox: {
    alignItems: "flex-start",
    gap: 12,
    margin: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.dangerBorder,
    borderRadius: radius.lg,
    backgroundColor: colors.dangerSoft,
  },
  errorText: { fontFamily: fonts.medium, fontSize: 14, color: colors.danger },
  retryButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceSoft,
  },
  retryText: { fontFamily: fonts.bold, fontSize: 14, color: colors.text },
  list: { paddingHorizontal: 20, paddingBottom: 24 },
  row: { justifyContent: "space-between" },
  empty: { alignItems: "center", gap: 14, paddingVertical: 64 },
  emptyText: {
    fontFamily: fonts.semibold,
    fontSize: 16,
    color: colors.textSecondary,
  },
});
