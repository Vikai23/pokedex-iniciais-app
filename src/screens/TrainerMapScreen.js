import { useState } from "react";
import { Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import TypeBadge from "@components/TypeBadge";
import { getImageUrl } from "@data/pokedex";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";

export default function TrainerMapScreen({ navigation, route }) {
  const { trainers, index, map, teamGames } = route.params;

  const [current, setCurrent] = useState(index);
  const [tab, setTab] = useState("map");

  const trainer = trainers[current];

  const hasBadge = Boolean(trainer.badgeName);
  const currentTab = tab === "badge" && !hasBadge ? "map" : tab;

  const tabs = [
    { key: "map", label: "Mapa" },
    { key: "team", label: "Time" },
  ];
  if (hasBadge) {
    tabs.push({ key: "badge", label: "Insígnia" });
  }

  return (
    <View style={styles.overlay}>
      <View style={styles.sheet}>
        <View style={styles.header}>
          <View style={styles.spriteBox}>
            <Image source={{ uri: trainer.spriteUrl }} style={styles.sprite} resizeMode="contain" />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.role}>{trainer.role}</Text>
            <Text style={styles.name}>{trainer.name}</Text>
            <View style={styles.types}>
              {trainer.types.map((type) => (
                <TypeBadge key={type} type={type} />
              ))}
            </View>
          </View>
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => navigation.goBack()}
            accessibilityRole="button"
            accessibilityLabel="Fechar o painel"
          >
            <FontAwesome6 name="xmark" size={22} color={COLORS.muted} />
          </TouchableOpacity>
        </View>

        <View style={styles.tabs}>
          {tabs.map((item) => {
            const active = currentTab === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[styles.tab, active && styles.tabActive]}
                onPress={() => setTab(item.key)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <Text style={[styles.tabText, active && styles.tabTextActive]}>{item.label}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {currentTab === "map" ? (
          <View style={styles.mapArea}>
            <View style={[styles.mapBox, { aspectRatio: map.width / map.visibleHeight }]}>
              <Image
                source={{ uri: map.url }}
                style={[styles.mapImage, { aspectRatio: map.width / map.height }]}
                resizeMode="stretch"
              />
              {trainer.mapX !== null ? (
                <View
                  style={[
                    styles.marker,
                    {
                      left: `${(trainer.mapX / map.width) * 100}%`,
                      top: `${(trainer.mapY / map.visibleHeight) * 100}%`,
                    },
                  ]}
                />
              ) : null}
            </View>

            <View style={styles.placeBar}>
              <FontAwesome6 name="location-dot" size={14} color={COLORS.red} />
              <Text style={styles.placeName}>{trainer.place}</Text>
            </View>
          </View>
        ) : null}

        {currentTab === "team" ? (
          <>
            <Text style={styles.small}>Time em {teamGames}, na ordem da batalha.</Text>

            <ScrollView style={styles.teamList} contentContainerStyle={styles.teamListContent}>
              {trainer.team.map((pokemon, teamIndex) => (
                <View key={`${teamIndex}-${pokemon.name}`} style={styles.teamRow}>
                  <Image
                    source={{ uri: getImageUrl(pokemon.name) }}
                    style={styles.teamImage}
                    resizeMode="contain"
                  />

                  <View style={styles.teamInfo}>
                    <View style={styles.teamTop}>
                      <Text style={styles.teamName}>{pokemon.name}</Text>
                      <Text style={styles.teamLevel}>Nv. {pokemon.level}</Text>
                    </View>
                    {pokemon.note ? <Text style={styles.small}>{pokemon.note}</Text> : null}

                    {pokemon.evolutions.length === 1 ? (
                      <Text style={styles.small}>Não evolui</Text>
                    ) : (
                      <View style={styles.evolutions}>
                        {pokemon.evolutions.map((stage, stageIndex) => (
                          <View key={stage} style={styles.stage}>
                            {stageIndex > 0 ? (
                              <FontAwesome6 name="chevron-right" size={9} color={COLORS.muted} />
                            ) : null}
                            <View style={[styles.stageBox, stage === pokemon.name && styles.stageBoxActive]}>
                              <Image
                                source={{ uri: getImageUrl(stage) }}
                                style={styles.stageImage}
                                resizeMode="contain"
                              />
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                </View>
              ))}
            </ScrollView>
          </>
        ) : null}

        {currentTab === "badge" ? (
          <View style={styles.badgeArea}>
            <Image source={{ uri: trainer.badgeImageUrl }} style={styles.badgeImage} resizeMode="contain" />
            <Text style={styles.badgeName}>{trainer.badgeName}</Text>
            <Text style={styles.badgeOriginal}>{trainer.badgeOriginalName} no jogo</Text>
            <Text style={styles.badgeText}>
              Você ganha essa insígnia quando vence {trainer.name} no ginásio da {trainer.place}.
            </Text>
          </View>
        ) : null}

        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.arrowButton, current === 0 && styles.arrowDisabled]}
            onPress={() => setCurrent(current - 1)}
            disabled={current === 0}
            accessibilityRole="button"
            accessibilityLabel="Treinador anterior"
          >
            <FontAwesome6 name="chevron-left" size={16} color={COLORS.text} />
          </TouchableOpacity>
          <Text style={styles.counter}>
            {current + 1} de {trainers.length}
          </Text>
          <TouchableOpacity
            style={[styles.arrowButton, current === trainers.length - 1 && styles.arrowDisabled]}
            onPress={() => setCurrent(current + 1)}
            disabled={current === trainers.length - 1}
            accessibilityRole="button"
            accessibilityLabel="Próximo treinador"
          >
            <FontAwesome6 name="chevron-right" size={16} color={COLORS.text} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(0, 0, 0, 0.6)",
  },
  sheet: {
    maxHeight: "92%",
    gap: SPACING.md + 2,
    paddingTop: SPACING.xl,
    paddingHorizontal: SPACING.xl,
    paddingBottom: SPACING.xxl + 8,
    backgroundColor: COLORS.panel,
    borderTopLeftRadius: RADIUS.xl,
    borderTopRightRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md + 2,
  },
  spriteBox: {
    width: 84,
    height: 84,
    borderRadius: RADIUS.lg,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.panelLight,
  },
  sprite: {
    width: 80,
    height: 80,
  },
  headerInfo: {
    flex: 1,
    gap: SPACING.xs,
  },
  role: {
    color: COLORS.redLight,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  name: {
    color: COLORS.text,
    fontSize: 22,
    fontWeight: "900",
  },
  types: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
  },
  closeButton: {
    width: TOUCH_SIZE,
    height: TOUCH_SIZE,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "flex-start",
  },
  tabs: {
    flexDirection: "row",
    padding: SPACING.xs,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.panelLight,
  },
  tab: {
    flex: 1,
    minHeight: TOUCH_SIZE,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: RADIUS.sm,
  },
  tabActive: {
    backgroundColor: COLORS.red,
  },
  tabText: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "800",
  },
  tabTextActive: {
    color: COLORS.white,
  },
  mapArea: {
    gap: SPACING.sm + 2,
  },
  mapBox: {
    width: "100%",
    overflow: "hidden",
    borderRadius: RADIUS.sm + 2,
    backgroundColor: COLORS.panelLight,
  },
  mapImage: {
    width: "100%",
  },
  marker: {
    position: "absolute",
    width: 18,
    height: 18,
    marginLeft: -9,
    marginTop: -9,
    borderRadius: 9,
    backgroundColor: COLORS.red,
    borderWidth: 3,
    borderColor: COLORS.white,
  },
  placeBar: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.sm + 2,
    paddingHorizontal: SPACING.md + 2,
    borderRadius: RADIUS.sm + 2,
    backgroundColor: COLORS.panelLight,
  },
  placeName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
  },
  small: {
    color: COLORS.muted,
    fontSize: 12,
  },
  teamList: {
    flexShrink: 1,
  },
  teamListContent: {
    gap: SPACING.sm,
  },
  teamRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.panelLight,
  },
  teamImage: {
    width: 56,
    height: 56,
  },
  teamInfo: {
    flex: 1,
    gap: SPACING.xs,
  },
  teamTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  teamName: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
  },
  teamLevel: {
    color: COLORS.muted,
    fontSize: 13,
    fontWeight: "800",
  },
  evolutions: {
    flexDirection: "row",
    alignItems: "center",
  },
  stage: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.xs,
    marginRight: SPACING.xs,
  },
  stageBox: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  stageBoxActive: {
    backgroundColor: COLORS.background,
    borderColor: COLORS.red,
  },
  stageImage: {
    width: 28,
    height: 28,
  },
  badgeArea: {
    alignItems: "center",
    gap: 6,
    padding: SPACING.lg,
    borderRadius: RADIUS.lg - 4,
    backgroundColor: COLORS.panelLight,
  },
  badgeImage: {
    width: 96,
    height: 96,
    marginBottom: 6,
  },
  badgeName: {
    color: COLORS.text,
    fontSize: 20,
    fontWeight: "900",
  },
  badgeOriginal: {
    color: COLORS.muted,
    fontSize: 13,
    fontStyle: "italic",
  },
  badgeText: {
    color: COLORS.text,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 6,
  },
  controls: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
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
  counter: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
  },
});
