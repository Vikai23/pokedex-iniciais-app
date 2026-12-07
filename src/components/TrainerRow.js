import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import TypeBadge from "@components/TypeBadge";
import { COLORS } from "@theme/colors";
import { SPACING } from "@theme/spacing";

// Linha de um treinador (líder de ginásio ou Elite dos 4): sprite, nome, um texto curto e os tipos.
// Tocando, a tela abre o painel com o mapa.
export default function TrainerRow({ trainer, subtitle, onPress }) {
  return (
    <TouchableOpacity
      style={styles.row}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${trainer.name}, ${subtitle}`}
    >
      <Image source={{ uri: trainer.spriteUrl }} style={styles.sprite} resizeMode="contain" />
      <View style={styles.info}>
        <Text style={styles.name}>{trainer.name}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      <View style={styles.types}>
        {trainer.types.map((type) => (
          <TypeBadge key={type} type={type} />
        ))}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    paddingVertical: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  sprite: {
    width: 52,
    height: 52,
  },
  info: {
    flex: 1,
  },
  name: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "800",
  },
  subtitle: {
    color: COLORS.muted,
    fontSize: 13,
  },
  types: {
    alignItems: "flex-end",
    gap: SPACING.xs,
  },
});
