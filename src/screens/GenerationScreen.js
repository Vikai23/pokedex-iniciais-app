import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import Screen from "@components/Screen";
import SectionCard from "@components/SectionCard";
import TrainerRow from "@components/TrainerRow";
import TypeBadge from "@components/TypeBadge";
import {
  getEliteFour,
  getGeneration,
  getGymLeaders,
  getImageUrl,
  getStarters,
} from "@data/pokedex";
import { COLORS, getTypeColor } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";
import { formatNumber } from "@utils/format";

// Tela de uma geração: escolher o inicial, onde conseguir eles,
// o mapa da região, os líderes de ginásio e a Elite dos 4
export default function GenerationScreen({ navigation, route }) {
  const { generationId } = route.params;

  const generation = getGeneration(generationId);
  const starters = getStarters(generationId);
  const gymLeaders = getGymLeaders(generationId);
  const eliteFour = getEliteFour(generationId);

  // Posição do inicial escolhido na lista (0, 1 ou 2)
  const [current, setCurrent] = useState(0);

  // Coloca o nome da região no título da tela
  useEffect(() => {
    navigation.setOptions({ title: generation.region });
  }, [navigation, generation]);

  const starter = starters[current];
  const starterType = starter.types[0];

  // Altura do mapa que aparece na tela. Se não tiver "mapVisibleHeight", mostra a imagem inteira.
  const mapVisibleHeight = generation.mapVisibleHeight ?? generation.mapHeight;

  // Líderes e Elite dos 4 numa lista só, no formato que o painel do mapa usa.
  // Assim as setas do painel passam por todos eles, um depois do outro.
  const trainers = [
    ...gymLeaders.map((leader) => ({
      ...leader,
      role: `Líder de ginásio · ${leader.badge}ª insígnia`,
      place: leader.city,
    })),
    ...eliteFour.map((member) => ({
      ...member,
      role: `Elite dos 4 · ${member.position}º desafio`,
      badgeName: null,
    })),
  ];

  // Abre o painel com o mapa, começando pelo treinador tocado
  function openTrainer(index) {
    navigation.navigate("TrainerMap", {
      trainers,
      index,
      teamGames: generation.teamGames,
      map: {
        url: generation.mapUrl,
        width: generation.mapWidth,
        height: generation.mapHeight,
        visibleHeight: mapVisibleHeight,
      },
    });
  }

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.label}>Geração {generation.id}</Text>
          <Text style={styles.region}>{generation.region}</Text>
          <Text style={styles.games}>{generation.games}</Text>
          {/* A Unova não tem remake, então essa linha só aparece quando tem */}
          {generation.remakes ? (
            <Text style={styles.games}>
              <Text style={styles.remakesLabel}>Remakes: </Text>
              {generation.remakes}
            </Text>
          ) : null}
        </View>

        <Text style={styles.chooseTitle}>Escolha seu inicial</Text>

        {/* As 3 bolinhas com os iniciais. Tocando em uma, ela vira a escolhida. */}
        <View style={styles.choices}>
          {starters.map((item, index) => {
            const active = index === current;
            const type = item.types[0];
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.choice}
                onPress={() => setCurrent(index)}
                accessibilityRole="button"
                accessibilityLabel={`Escolher ${item.name}`}
                accessibilityState={{ selected: active }}
              >
                <View
                  style={[
                    styles.choiceCircle,
                    active && {
                      backgroundColor: getTypeColor(type, "26"),
                      borderColor: getTypeColor(type),
                    },
                  ]}
                >
                  <Image
                    source={{ uri: getImageUrl(item.name) }}
                    style={styles.choiceImage}
                    resizeMode="contain"
                  />
                </View>
                <Text style={[styles.choiceName, active && styles.choiceNameActive]}>{item.name}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Cartão grande do inicial escolhido, com o fundo na cor do tipo dele */}
        <View
          style={[
            styles.starterCard,
            {
              backgroundColor: getTypeColor(starterType, "26"),
              borderColor: getTypeColor(starterType, "66"),
            },
          ]}
        >
          <View style={styles.artRow}>
            <TouchableOpacity
              style={[styles.arrowButton, current === 0 && styles.arrowDisabled]}
              onPress={() => setCurrent(current - 1)}
              disabled={current === 0}
              accessibilityRole="button"
              accessibilityLabel="Inicial anterior"
            >
              <FontAwesome6 name="chevron-left" size={16} color={COLORS.text} />
            </TouchableOpacity>

            <View style={[styles.glow, { backgroundColor: getTypeColor(starterType, "40") }]}>
              <Image
                source={{ uri: getImageUrl(starter.name) }}
                style={styles.starterImage}
                resizeMode="contain"
              />
            </View>

            <TouchableOpacity
              style={[styles.arrowButton, current === starters.length - 1 && styles.arrowDisabled]}
              onPress={() => setCurrent(current + 1)}
              disabled={current === starters.length - 1}
              accessibilityRole="button"
              accessibilityLabel="Próximo inicial"
            >
              <FontAwesome6 name="chevron-right" size={16} color={COLORS.text} />
            </TouchableOpacity>
          </View>

          <Text style={styles.starterNumber}>{formatNumber(starter.id)}</Text>
          <Text style={styles.starterName}>{starter.name}</Text>
          <TypeBadge type={starterType} />
          <Text style={styles.starterText}>{starter.description}</Text>

          {/* Botão na cor do tipo (planta, fogo ou água) */}
          <TouchableOpacity
            style={[styles.seeButton, { backgroundColor: getTypeColor(starterType) }]}
            onPress={() => navigation.navigate("Pokemon", { pokemonId: starter.id })}
            accessibilityRole="button"
          >
            <Text style={styles.seeButtonText}>Ver na Pokédex</Text>
            <FontAwesome6 name="arrow-right" size={14} color={COLORS.background} />
          </TouchableOpacity>
        </View>

        <SectionCard title="Onde conseguir os iniciais">
          <Text style={styles.text}>{generation.starterLocation}</Text>
        </SectionCard>

        <SectionCard title="Mapa da região">
          {/* A caixa tem o tamanho da parte visível e esconde o que passar dela */}
          <View style={[styles.mapBox, { aspectRatio: generation.mapWidth / mapVisibleHeight }]}>
            <Image
              source={{ uri: generation.mapUrl }}
              style={[styles.mapImage, { aspectRatio: generation.mapWidth / generation.mapHeight }]}
              resizeMode="stretch"
            />
          </View>
          <Text style={styles.small}>Mapa: Serebii.net</Text>
        </SectionCard>

        <SectionCard title="Líderes de ginásio">
          <Text style={styles.small}>
            Em {generation.gymGames}, na ordem das insígnias. Toque em um líder para ver a cidade
            no mapa, o time e a insígnia.
          </Text>
          {gymLeaders.map((leader, index) => (
            <TrainerRow
              key={leader.name}
              trainer={leader}
              subtitle={`${leader.badge}ª insígnia · ${leader.city}`}
              onPress={() => openTrainer(index)}
            />
          ))}
        </SectionCard>

        <SectionCard title="Elite dos 4">
          <Text style={styles.small}>
            Na ordem em que são enfrentados. Toque em um para ver onde fica no mapa e o time.
          </Text>
          {eliteFour.map((member, index) => (
            <TrainerRow
              key={member.name}
              trainer={member}
              subtitle={`${member.position}º desafio · ${member.place}`}
              onPress={() => openTrainer(gymLeaders.length + index)}
            />
          ))}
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
  header: {
    gap: 2,
    paddingHorizontal: SPACING.xs,
  },
  label: {
    color: COLORS.redLight,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
  region: {
    color: COLORS.text,
    fontSize: 34,
    fontWeight: "900",
  },
  games: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  remakesLabel: {
    color: COLORS.text,
    fontWeight: "700",
  },
  chooseTitle: {
    color: COLORS.text,
    fontSize: 18,
    fontWeight: "800",
    marginTop: SPACING.sm,
  },
  // Linha com as 3 bolinhas dos iniciais
  choices: {
    flexDirection: "row",
    justifyContent: "space-around",
  },
  choice: {
    alignItems: "center",
    gap: 6,
  },
  // A bolinha do inicial escolhido ganha o fundo e a borda na cor do tipo
  choiceCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.panel,
    borderWidth: 2,
    borderColor: COLORS.line,
  },
  choiceImage: {
    width: 62,
    height: 62,
  },
  choiceName: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: "600",
  },
  choiceNameActive: {
    color: COLORS.text,
    fontWeight: "800",
  },
  starterCard: {
    alignItems: "center",
    gap: 6,
    paddingVertical: SPACING.xl,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
  },
  // Linha com a seta da esquerda, a imagem e a seta da direita
  artRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "stretch",
    marginBottom: SPACING.sm,
  },
  arrowButton: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    borderRadius: TOUCH_SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.panelLight,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  arrowDisabled: {
    opacity: 0.3,
  },
  // Círculo atrás da imagem, que dá um brilho na cor do tipo
  glow: {
    width: 170,
    height: 170,
    borderRadius: 85,
    alignItems: "center",
    justifyContent: "center",
  },
  starterImage: {
    width: 160,
    height: 160,
  },
  starterNumber: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 1,
  },
  starterName: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "900",
  },
  // A altura mínima evita que o cartão fique pulando de tamanho quando troca o inicial
  starterText: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
    minHeight: 88,
    textAlign: "center",
    marginTop: SPACING.sm,
  },
  seeButton: {
    minHeight: TOUCH_SIZE + 4,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    marginTop: 6,
    paddingHorizontal: SPACING.xxl,
    borderRadius: RADIUS.xl,
  },
  seeButtonText: {
    color: COLORS.background,
    fontSize: 15,
    fontWeight: "800",
  },
  text: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
  },
  small: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 17,
  },
  // Caixa do mapa. O "overflow: hidden" corta o que passar da altura da caixa.
  mapBox: {
    width: "100%",
    overflow: "hidden",
    borderRadius: RADIUS.sm + 2,
    backgroundColor: COLORS.panelLight,
  },
  mapImage: {
    width: "100%",
  },
});
