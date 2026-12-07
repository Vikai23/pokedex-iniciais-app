import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Quadradinho com um dado curto, como "Altura 0,7 m" ou "Nível 16".
// Fica um do lado do outro dentro de uma linha (o "flex: 1" divide o espaço igual).
export default function InfoBox({ label, value }) {
  return (
    <View style={styles.box}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value} numberOfLines={2}>
        {value}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    flex: 1,
    gap: SPACING.xs,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.md + 2,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.md + 2,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  label: {
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    textTransform: "uppercase",
  },
  value: {
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
  },
});
