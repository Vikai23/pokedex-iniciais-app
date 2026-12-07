import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS } from "@theme/colors";
import { SPACING } from "@theme/spacing";

// Mensagem para quando não tem nada para mostrar (ex: o time ainda vazio).
// "image" é uma imagem local, vinda de um require.
export default function EmptyState({ image, title, message }) {
  return (
    <View style={styles.container}>
      {image ? <Image source={image} style={styles.image} resizeMode="contain" /> : null}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    gap: SPACING.sm,
    paddingVertical: SPACING.xxl * 2,
    paddingHorizontal: SPACING.xxl,
  },
  image: {
    width: 120,
    height: 120,
    marginBottom: SPACING.sm,
  },
  title: {
    color: COLORS.text,
    fontSize: 19,
    fontWeight: "800",
    textAlign: "center",
  },
  message: {
    color: COLORS.muted,
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
});
