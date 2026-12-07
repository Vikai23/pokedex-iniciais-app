import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import Screen from "@components/Screen";
import { getGenerations, getImageUrl, getStarters } from "@data/pokedex";
import { COLORS, getTypeColor } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Pokédex: lista das 5 gerações. Tocando em uma, abre a tela com os iniciais dela.
export default function GenerationsScreen({ navigation }) {
  const generations = getGenerations();

  // Um cartão para cada geração, com as bolinhas dos 3 iniciais
  function renderGeneration({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => navigation.navigate("Generation", { generationId: item.id })}
        accessibilityRole="button"
        accessibilityLabel={`Geração ${item.id}, ${item.region}`}
      >
        <View style={styles.numberCircle}>
          <Text style={styles.numberText}>{item.id}</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.region}>{item.region}</Text>
          <Text style={styles.games} numberOfLines={1}>
            {item.games}
          </Text>
          <View style={styles.starters}>
            {getStarters(item.id).map((starter) => (
              <View
                key={starter.id}
                style={[
                  styles.starterCircle,
                  {
                    backgroundColor: getTypeColor(starter.types[0], "26"),
                    borderColor: getTypeColor(starter.types[0], "66"),
                  },
                ]}
              >
                <Image
                  source={{ uri: getImageUrl(starter.name) }}
                  style={styles.starterImage}
                  resizeMode="contain"
                />
              </View>
            ))}
          </View>
        </View>

        <FontAwesome6 name="chevron-right" size={16} color={COLORS.muted} />
      </TouchableOpacity>
    );
  }

  return (
    <Screen>
      <FlatList
        data={generations}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderGeneration}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.intro}>
            <Text style={styles.title}>Pokédex dos Iniciais</Text>
            <Text style={styles.subtitle}>
              Escolha uma geração para ver os 3 iniciais, o mapa, os líderes de ginásio e a Elite dos 4.
            </Text>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: {
    gap: SPACING.md,
    padding: SPACING.lg,
  },
  intro: {
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xs,
    paddingBottom: SPACING.xs,
  },
  title: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md + 2,
    padding: SPACING.lg,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  // Bolinha vermelha com o número da geração
  numberCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: COLORS.red,
    alignItems: "center",
    justifyContent: "center",
  },
  numberText: {
    color: COLORS.white,
    fontSize: 20,
    fontWeight: "900",
  },
  info: {
    flex: 1,
    gap: 2,
  },
  region: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "800",
  },
  games: {
    color: COLORS.muted,
    fontSize: 12,
  },
  starters: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginTop: SPACING.sm + 2,
  },
  // Bolinha na cor do tipo (planta, fogo ou água) com o inicial dentro
  starterCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  starterImage: {
    width: 44,
    height: 44,
  },
});
