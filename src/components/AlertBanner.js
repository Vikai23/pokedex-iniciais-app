import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { ALERT_COLORS } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Ícone e título de cada tipo de aviso
const TYPES = {
  danger: { icon: "circle-exclamation", label: "Erro" },
  success: { icon: "circle-check", label: "Pronto" },
  info: { icon: "circle-info", label: "Aviso" },
};

// Faixa de aviso: erro (vermelha), sucesso (verde) ou informação (azul).
// O "x" esconde a faixa. Se a tela passar "onClose", ela também fica sabendo.
export default function AlertBanner({ type = "info", message, onClose }) {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  const { icon, label } = TYPES[type];
  const colors = ALERT_COLORS[type];

  function close() {
    setVisible(false);
    if (onClose) onClose();
  }

  return (
    <View style={[styles.banner, { backgroundColor: colors.background }]} accessibilityRole="alert">
      <FontAwesome6 name={icon} size={20} color={colors.text} />
      <View style={styles.texts}>
        <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
        <Text style={[styles.message, { color: colors.text }]}>{message}</Text>
      </View>
      {/* O hitSlop aumenta a área de toque do "x" sem aumentar o desenho */}
      <TouchableOpacity
        onPress={close}
        hitSlop={14}
        accessibilityRole="button"
        accessibilityLabel="Fechar aviso"
      >
        <FontAwesome6 name="xmark" size={16} color={colors.text} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: SPACING.md,
    paddingVertical: SPACING.md + 2,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm + 2,
  },
  texts: {
    flex: 1,
    gap: 2,
  },
  label: {
    fontSize: 15,
    fontWeight: "700",
  },
  message: {
    fontSize: 13,
    lineHeight: 18,
  },
});
