import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { COLORS } from "@theme/colors";
import { SPACING, TOUCH_SIZE } from "@theme/spacing";

// Botão em forma de pílula para escolher uma opção (ex: o filtro "Capturados"
// ou a geração na escolha da espécie). O escolhido fica vermelho.
export default function FilterChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.chip, active && styles.chipActive]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
    >
      <Text style={[styles.label, active && styles.labelActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  chip: {
    minHeight: TOUCH_SIZE,
    justifyContent: "center",
    paddingHorizontal: SPACING.lg,
    borderRadius: TOUCH_SIZE / 2,
    borderWidth: 1,
    borderColor: COLORS.line,
    backgroundColor: COLORS.panel,
  },
  chipActive: {
    backgroundColor: COLORS.red,
    borderColor: COLORS.red,
  },
  label: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
  },
  labelActive: {
    color: COLORS.white,
  },
});
