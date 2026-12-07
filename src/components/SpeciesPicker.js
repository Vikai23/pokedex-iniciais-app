import { useState } from "react";
import { FlatList, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import FilterChip from "@components/FilterChip";
import { getAllPokemon, getGenerations, getImageUrl, getPokemon } from "@data/pokedex";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Escolha da espécie no formulário: primeiro a geração, depois um dos 9 Pokémon dela.
// "selectedId" é o número do Pokémon escolhido e "onSelect" avisa a tela quando ele muda.
export default function SpeciesPicker({ selectedId, onSelect }) {
  const generations = getGenerations();
  const selected = selectedId ? getPokemon(selectedId) : null;

  // Geração que está aparecendo: a do Pokémon já escolhido (na edição) ou a primeira
  const [generationId, setGenerationId] = useState(selected ? selected.generation : 1);
  const pokemonList = getAllPokemon().filter((pokemon) => pokemon.generation === generationId);

  return (
    <View style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {generations.map((generation) => (
          <FilterChip
            key={generation.id}
            label={generation.region}
            active={generation.id === generationId}
            onPress={() => setGenerationId(generation.id)}
          />
        ))}
      </ScrollView>

      <FlatList
        horizontal
        data={pokemonList}
        keyExtractor={(item) => String(item.id)}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.row}
        renderItem={({ item }) => {
          const active = item.id === selectedId;
          return (
            <TouchableOpacity
              style={styles.option}
              onPress={() => onSelect(item.id)}
              accessibilityRole="button"
              accessibilityLabel={`Escolher ${item.name}`}
              accessibilityState={{ selected: active }}
            >
              <View style={[styles.circle, active && styles.circleActive]}>
                <Image source={{ uri: getImageUrl(item.name) }} style={styles.image} resizeMode="contain" />
              </View>
              <Text style={[styles.name, active && styles.nameActive]} numberOfLines={1}>
                {item.name}
              </Text>
            </TouchableOpacity>
          );
        }}
      />

      <Text style={styles.selected}>
        {selected ? `Escolhido: ${selected.name}` : "Nenhum Pokémon escolhido ainda"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: SPACING.md,
  },
  row: {
    gap: SPACING.sm,
  },
  option: {
    width: 78,
    alignItems: "center",
    gap: SPACING.xs,
  },
  circle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.panel,
    borderWidth: 2,
    borderColor: COLORS.line,
  },
  // O escolhido ganha a borda vermelha
  circleActive: {
    borderColor: COLORS.red,
    backgroundColor: COLORS.panelLight,
  },
  image: {
    width: 56,
    height: 56,
  },
  name: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "600",
  },
  nameActive: {
    color: COLORS.text,
    fontWeight: "800",
  },
  selected: {
    color: COLORS.muted,
    fontSize: 13,
    padding: SPACING.sm,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.panel,
    overflow: "hidden",
  },
});
