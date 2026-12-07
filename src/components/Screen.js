import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS } from "@theme/colors";

// Fundo escuro de todas as telas, respeitando a área segura (notch e barra de baixo).
// "edges" diz quais bordas proteger: em cima quem cuida é o header da navegação.
export default function Screen({ children, edges = ["bottom"] }) {
  return (
    <SafeAreaView style={styles.screen} edges={edges}>
      {children}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
});
