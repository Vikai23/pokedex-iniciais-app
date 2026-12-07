import { StyleSheet, Text, TextInput, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";

// Campo do formulário: o rótulo em cima, o campo no meio e a mensagem de erro logo embaixo.
// Se receber "children", mostra eles no lugar da caixa de texto (ex: a escolha da espécie).
// O resto das props (value, onChangeText, keyboardType...) vai direto para o TextInput.
export default function FormField({ label, error, children, ...inputProps }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      {children ?? (
        <TextInput
          style={[styles.input, error && styles.inputError]}
          placeholderTextColor={COLORS.muted}
          accessibilityLabel={label}
          {...inputProps}
        />
      )}

      {error ? (
        <View style={styles.errorRow}>
          <FontAwesome6 name="circle-exclamation" size={12} color={COLORS.redLight} />
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    gap: SPACING.sm,
  },
  label: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  input: {
    minHeight: TOUCH_SIZE + 4,
    paddingHorizontal: SPACING.lg,
    color: COLORS.text,
    fontSize: 16,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  // Borda vermelha no campo com problema
  inputError: {
    borderColor: COLORS.redLight,
  },
  errorRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  errorText: {
    flex: 1,
    color: COLORS.redLight,
    fontSize: 13,
  },
});
