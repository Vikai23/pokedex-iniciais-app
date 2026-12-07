import { StyleSheet, Text, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { COLORS } from "@theme/colors";
import { getStatusLabel } from "@utils/member-status";

// Etiqueta do status do Pokémon no time: verde para "Capturado" e amarela para "Quero capturar"
export default function StatusBadge({ status }) {
  const caught = status === "caught";
  const color = caught ? COLORS.green : COLORS.yellow;

  return (
    <View style={[styles.badge, caught ? styles.caught : styles.wanted]}>
      <FontAwesome6 name={caught ? "check" : "bullseye"} size={10} color={color} />
      <Text style={[styles.label, { color }]}>{getStatusLabel(status)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 3,
    paddingHorizontal: 9,
    borderRadius: 10,
    borderWidth: 1,
  },
  // O "1F" e o "55" no fim da cor são a transparência (bem fraquinha no fundo, mais forte na borda)
  caught: {
    backgroundColor: COLORS.green + "1F",
    borderColor: COLORS.green + "55",
  },
  wanted: {
    backgroundColor: COLORS.yellow + "1F",
    borderColor: COLORS.yellow + "55",
  },
  label: {
    fontSize: 12,
    fontWeight: "700",
  },
});
