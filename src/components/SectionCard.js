import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Caixa escura com um título pequeno em cima (ex: "Descrição" ou "Evoluções")
export default function SectionCard({ title, children }) {
  return (
    <View style={styles.card}>
      {title ? <Text style={styles.title}>{title}</Text> : null}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: SPACING.md,
    padding: SPACING.lg + 2,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  title: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1.5,
    textTransform: "uppercase",
  },
});
