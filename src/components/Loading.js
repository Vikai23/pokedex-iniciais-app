import { ActivityIndicator, StyleSheet, View } from "react-native";
import { COLORS } from "@theme/colors";

// "Carregando" no meio da tela, enquanto os dados são lidos do celular
export default function Loading() {
  return (
    <View style={styles.center}>
      <ActivityIndicator size="large" color={COLORS.red} accessibilityLabel="Carregando" />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
