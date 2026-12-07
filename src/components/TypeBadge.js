import { StyleSheet, Text, View } from "react-native";
import { COLORS, TYPE_COLORS, TYPE_LABELS } from "@theme/colors";

// Etiqueta colorida com o tipo do Pokémon (ex: Planta, Fogo, Água).
// A cor do fundo muda com o tipo, por isso ela vem junto no "style".
export default function TypeBadge({ type }) {
  return (
    <View style={[styles.badge, { backgroundColor: TYPE_COLORS[type] }]}>
      <Text style={styles.label}>{TYPE_LABELS[type]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  label: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
    textShadowColor: "rgba(0, 0, 0, 0.35)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
});
