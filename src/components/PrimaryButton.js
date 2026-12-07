import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";

// Cor do texto e do ícone de cada tipo de botão
const TEXT_COLORS = {
  primary: COLORS.white,
  outline: COLORS.text,
  danger: COLORS.redLight,
};

// Botão do app. "variant" escolhe o visual: "primary" (vermelho, para a ação principal),
// "outline" (só com borda) ou "danger" (borda vermelha, para excluir).
// "icon" é o nome de um ícone do FontAwesome6, que aparece antes do texto.
export default function PrimaryButton({ label, onPress, icon, variant = "primary", disabled = false }) {
  const textColor = TEXT_COLORS[variant];

  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], disabled && styles.disabled]}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
    >
      {icon ? <FontAwesome6 name={icon} size={15} color={textColor} /> : null}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: TOUCH_SIZE + 4,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: SPACING.sm,
    paddingHorizontal: SPACING.xxl,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
  },
  primary: {
    backgroundColor: COLORS.red,
    borderColor: COLORS.red,
  },
  outline: {
    borderColor: COLORS.line,
  },
  danger: {
    borderColor: COLORS.redLight,
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontSize: 15,
    fontWeight: "800",
  },
});
