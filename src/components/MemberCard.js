import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import StatusBadge from "@components/StatusBadge";
import { getImageUrl, getPokemon, getShinyImageUrl } from "@data/pokedex";
import { COLORS, getTypeColor } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";

// Linha de um Pokémon do time na lista: imagem, apelido, espécie, nível, jogo e status.
// Tocando, a tela abre os detalhes dele.
export default function MemberCard({ member, onPress }) {
  // A espécie (Charmander, Piplup...) vem dos dados da Pokédex pelo número salvo
  const species = getPokemon(member.speciesId);
  const mainType = species.types[0];
  const imageUrl = member.shiny ? getShinyImageUrl(species.name) : getImageUrl(species.name);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${member.nickname}, ${species.name}, nível ${member.level}`}
    >
      <View
        style={[
          styles.imageCircle,
          { backgroundColor: getTypeColor(mainType, "26"), borderColor: getTypeColor(mainType, "66") },
        ]}
      >
        <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
      </View>

      <View style={styles.info}>
        <View style={styles.nameRow}>
          <Text style={styles.nickname} numberOfLines={1}>
            {member.nickname}
          </Text>
          {member.shiny ? <FontAwesome6 name="star" solid size={12} color={COLORS.yellow} /> : null}
        </View>
        <Text style={styles.details} numberOfLines={1}>
          {species.name} · Nv. {member.level} · {member.game}
        </Text>
        <StatusBadge status={member.status} />
      </View>

      <FontAwesome6 name="chevron-right" size={14} color={COLORS.muted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md + 2,
    padding: SPACING.md + 2,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  // Bolinha na cor do tipo da espécie
  imageCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  image: {
    width: 56,
    height: 56,
  },
  // "flex-start" deixa a etiqueta do status do tamanho do texto, encostada à esquerda
  info: {
    flex: 1,
    alignItems: "flex-start",
    gap: SPACING.xs,
  },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  nickname: {
    flexShrink: 1,
    color: COLORS.text,
    fontSize: 17,
    fontWeight: "800",
  },
  details: {
    color: COLORS.muted,
    fontSize: 13,
  },
});
