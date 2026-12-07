import { StyleSheet, Text } from "react-native";
import { COLORS } from "@theme/colors";
import { getStatusLabel } from "@utils/member-status";

// Status do Pokémon no time, em texto simples:
// verde para "Capturado" e amarelo para "Quero capturar"
export default function StatusLabel({ status }) {
  return (
    <Text style={[styles.label, status === "caught" ? styles.caught : styles.wanted]}>
      {getStatusLabel(status)}
    </Text>
  );
}

const styles = StyleSheet.create({
  label: {
    fontSize: 13,
    fontWeight: "700",
  },
  caught: {
    color: COLORS.green,
  },
  wanted: {
    color: COLORS.yellow,
  },
});
