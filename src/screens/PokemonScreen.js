import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";
import InfoBox from "@components/InfoBox";
import Screen from "@components/Screen";
import SectionCard from "@components/SectionCard";
import TypeBadge from "@components/TypeBadge";
import {
  getCryUrl,
  getEvolutions,
  getImageUrl,
  getPokemon,
  getShinyImageUrl,
} from "@data/pokedex";
import { COLORS, getTypeColor } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";
import { formatDecimal, formatNumber } from "@utils/format";

// Ficha da Pokédex de um Pokémon: imagem (normal ou shiny), grito, tipos,
// altura, peso, descrição e a linha de evolução
export default function PokemonScreen({ navigation, route }) {
  const { pokemonId } = route.params;

  const pokemon = getPokemon(pokemonId);
  const evolutions = getEvolutions(pokemonId);
  const mainType = pokemon.types[0];

  // Mostra as imagens na versão shiny (a cor rara) quando for true
  const [shiny, setShiny] = useState(false);

  // Player do grito (o som que o Pokémon faz). Quando o Pokémon muda, o player troca o som sozinho.
  const cryPlayer = useAudioPlayer(getCryUrl(pokemon.name));

  // Coloca o nome do Pokémon no título da tela
  useEffect(() => {
    navigation.setOptions({ title: pokemon.name });
  }, [navigation, pokemon]);

  // Toca o grito desde o começo, mesmo se tocar várias vezes seguidas
  function playCry() {
    cryPlayer.seekTo(0);
    cryPlayer.play();
  }

  // Imagem normal ou shiny, conforme o botão escolhido
  function imageOf(name) {
    return shiny ? getShinyImageUrl(name) : getImageUrl(name);
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View
          style={[
            styles.top,
            { backgroundColor: getTypeColor(mainType, "26"), borderColor: getTypeColor(mainType, "66") },
          ]}
        >
          <Text style={styles.number}>{formatNumber(pokemon.id)}</Text>
          <Text style={styles.name}>{pokemon.name}</Text>

          <View style={[styles.glow, { backgroundColor: getTypeColor(mainType, "40") }]}>
            <Image source={{ uri: imageOf(pokemon.name) }} style={styles.artwork} resizeMode="contain" />
          </View>

          <View style={styles.types}>
            {pokemon.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </View>

          <View style={styles.actions}>
            {/* Troca a imagem entre a cor normal e a shiny */}
            <View style={styles.versions}>
              <TouchableOpacity
                style={[styles.version, !shiny && { backgroundColor: getTypeColor(mainType) }]}
                onPress={() => setShiny(false)}
                accessibilityRole="button"
                accessibilityState={{ selected: !shiny }}
              >
                <Text style={[styles.versionText, !shiny && styles.versionTextActive]}>Normal</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.version, shiny && { backgroundColor: getTypeColor(mainType) }]}
                onPress={() => setShiny(true)}
                accessibilityRole="button"
                accessibilityState={{ selected: shiny }}
              >
                <FontAwesome6 name="star" solid size={11} color={shiny ? COLORS.background : COLORS.muted} />
                <Text style={[styles.versionText, shiny && styles.versionTextActive]}>Shiny</Text>
              </TouchableOpacity>
            </View>

            {/* Botão só com ícone: o accessibilityLabel diz o que ele faz para o leitor de tela */}
            <TouchableOpacity
              style={styles.cryButton}
              onPress={playCry}
              accessibilityRole="button"
              accessibilityLabel="Ouvir o grito do Pokémon"
            >
              <FontAwesome6 name="volume-high" size={15} color={COLORS.text} />
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.stats}>
          <InfoBox label="Altura" value={`${formatDecimal(pokemon.height)} m`} />
          <InfoBox label="Peso" value={`${formatDecimal(pokemon.weight)} kg`} />
          <InfoBox label="Geração" value={`${pokemon.generation}ª`} />
        </View>

        <SectionCard title="Descrição">
          <Text style={styles.description}>{pokemon.description}</Text>
        </SectionCard>

        <SectionCard title="Evoluções">
          {/* Uma linha para cada estágio. Tocando, abre a Pokédex dele. */}
          {evolutions.map((evolution) => {
            const isCurrent = evolution.id === pokemon.id;
            return (
              <TouchableOpacity
                key={evolution.id}
                style={[
                  styles.evolution,
                  isCurrent && {
                    backgroundColor: getTypeColor(mainType, "26"),
                    borderColor: getTypeColor(mainType, "99"),
                  },
                ]}
                disabled={isCurrent}
                onPress={() => navigation.navigate("Pokemon", { pokemonId: evolution.id })}
                accessibilityRole="button"
              >
                <Image
                  source={{ uri: imageOf(evolution.name) }}
                  style={styles.evolutionImage}
                  resizeMode="contain"
                />
                <View style={styles.evolutionInfo}>
                  <Text style={styles.evolutionName}>{evolution.name}</Text>
                  <Text style={styles.evolutionLevel}>
                    {evolution.evolutionLevel
                      ? `Evolui no nível ${evolution.evolutionLevel}`
                      : "Primeiro estágio"}
                  </Text>
                </View>
                {isCurrent ? (
                  <Text style={styles.here}>Aqui</Text>
                ) : (
                  <FontAwesome6 name="chevron-right" size={14} color={COLORS.muted} />
                )}
              </TouchableOpacity>
            );
          })}
        </SectionCard>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: SPACING.md + 2,
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  // Topo com a imagem do Pokémon, com o fundo na cor do tipo dele
  top: {
    alignItems: "center",
    gap: 2,
    padding: SPACING.xl,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
  },
  number: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: 30,
    fontWeight: "900",
  },
  // Círculo atrás da imagem, que dá um brilho na cor do tipo
  glow: {
    width: 210,
    height: 210,
    borderRadius: 105,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: SPACING.md + 2,
  },
  artwork: {
    width: 200,
    height: 200,
  },
  types: {
    flexDirection: "row",
    gap: SPACING.sm,
  },
  // Linha com os botões Normal/Shiny e o do grito
  actions: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginTop: SPACING.md + 2,
  },
  versions: {
    flexDirection: "row",
    gap: SPACING.xs,
    padding: SPACING.xs,
    borderRadius: 26,
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  // O botão escolhido fica na cor do tipo do Pokémon
  version: {
    minHeight: TOUCH_SIZE,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: SPACING.lg,
    borderRadius: 20,
  },
  versionText: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: "800",
  },
  versionTextActive: {
    color: COLORS.background,
  },
  // Botão redondo com o alto-falante
  cryButton: {
    width: TOUCH_SIZE + 4,
    height: TOUCH_SIZE + 4,
    borderRadius: (TOUCH_SIZE + 4) / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.panel,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  // Quadradinhos com altura, peso e geração
  stats: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
  },
  description: {
    color: COLORS.text,
    fontSize: 16,
    lineHeight: 24,
  },
  // Uma linha para cada estágio da evolução. O que está aberto fica destacado na cor do tipo.
  evolution: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  evolutionImage: {
    width: 56,
    height: 56,
  },
  evolutionInfo: {
    flex: 1,
  },
  evolutionName: {
    color: COLORS.text,
    fontSize: 16,
    fontWeight: "800",
  },
  evolutionLevel: {
    color: COLORS.muted,
    fontSize: 13,
  },
  here: {
    color: COLORS.text,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
});
