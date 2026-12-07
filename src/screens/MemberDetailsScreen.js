import { useEffect, useState } from "react";
import { Alert, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import AlertBanner from "@components/AlertBanner";
import EmptyState from "@components/EmptyState";
import InfoBox from "@components/InfoBox";
import Loading from "@components/Loading";
import PrimaryButton from "@components/PrimaryButton";
import Screen from "@components/Screen";
import SectionCard from "@components/SectionCard";
import StatusLabel from "@components/StatusLabel";
import TypeBadge from "@components/TypeBadge";
import { getImageUrl, getPokemon, getShinyImageUrl } from "@data/pokedex";
import { deleteMember, getMemberById } from "@storage/team-storage";
import { COLORS, getTypeColor } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";
import { formatNumber } from "@utils/format";

// Detalhes de um Pokémon do time. Recebe o "memberId" da lista e tem as ações de editar e excluir.
export default function MemberDetailsScreen({ navigation, route }) {
  const { memberId } = route.params;
  const feedback = route.params?.feedback;

  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadMember() {
    try {
      setError("");
      setMember(await getMemberById(memberId));
    } catch (e) {
      setError("Não deu para ler este Pokémon do celular.");
    } finally {
      setLoading(false);
    }
  }

  // Lê o Pokémon quando a tela abre e quando ela volta a aparecer (depois da edição)
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadMember);
    return unsubscribe;
  }, [navigation, memberId]);

  // O aviso de "Alterações salvas" some sozinho depois de 3 segundos
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => navigation.setParams({ feedback: null }), 3000);
    return () => clearTimeout(timer);
  }, [feedback, navigation]);

  // Pergunta antes de apagar. O Alert tem duas opções: cancelar ou excluir.
  function confirmDelete() {
    Alert.alert(
      "Excluir Pokémon",
      `Quer mesmo tirar ${member.nickname} do seu time? Isso não dá para desfazer.`,
      [
        { text: "Cancelar", style: "cancel" },
        { text: "Excluir", style: "destructive", onPress: removeMember },
      ],
    );
  }

  async function removeMember() {
    try {
      await deleteMember(memberId);
      navigation.popTo("Home", { feedback: `${member.nickname} saiu do seu time.` });
    } catch (e) {
      setError("Não deu para excluir agora. Tente de novo.");
    }
  }

  if (loading) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }

  if (!member) {
    return (
      <Screen>
        {error ? <AlertBanner type="danger" message={error} /> : null}
        <EmptyState title="Pokémon não encontrado" message="Ele não está mais no seu time." />
      </Screen>
    );
  }

  const species = getPokemon(member.speciesId);
  const mainType = species.types[0];
  const imageUrl = member.shiny ? getShinyImageUrl(species.name) : getImageUrl(species.name);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.scroll}>
        {error ? <AlertBanner type="danger" message={error} /> : null}
        {feedback ? <AlertBanner key={feedback} type="success" message={feedback} /> : null}

        <View
          style={[
            styles.top,
            { backgroundColor: getTypeColor(mainType, "26"), borderColor: getTypeColor(mainType, "66") },
          ]}
        >
          <View style={[styles.glow, { backgroundColor: getTypeColor(mainType, "40") }]}>
            <Image source={{ uri: imageUrl }} style={styles.image} resizeMode="contain" />
          </View>
          <Text style={styles.nickname}>{member.nickname}</Text>
          <Text style={styles.species}>
            {formatNumber(species.id)} · {species.name}
          </Text>
          <View style={styles.types}>
            {species.types.map((type) => (
              <TypeBadge key={type} type={type} />
            ))}
          </View>
          <StatusLabel status={member.status} />
        </View>

        <View style={styles.row}>
          <InfoBox label="Nível" value={String(member.level)} />
          <InfoBox label="Shiny" value={member.shiny ? "Sim" : "Não"} />
        </View>
        <View style={styles.row}>
          <InfoBox label="Jogo" value={member.game} />
        </View>

        <SectionCard title="Sobre a espécie">
          <Text style={styles.description}>{species.description}</Text>
          <PrimaryButton
            label={`Ver ${species.name} na Pokédex`}
            icon="book-open"
            variant="outline"
            onPress={() => navigation.navigate("Pokemon", { pokemonId: species.id })}
          />
        </SectionCard>
      </ScrollView>

      {/* Editar e excluir ficam embaixo, perto do polegar */}
      <View style={styles.bottomBar}>
        <View style={styles.bottomButton}>
          <PrimaryButton label="Excluir" icon="trash" variant="danger" onPress={confirmDelete} />
        </View>
        <View style={styles.bottomButton}>
          <PrimaryButton
            label="Editar"
            icon="pen"
            onPress={() => navigation.navigate("MemberForm", { memberId })}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  scroll: {
    gap: SPACING.md + 2,
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  // Topo com a imagem, o apelido e a espécie, com o fundo na cor do tipo
  top: {
    alignItems: "center",
    gap: 6,
    padding: SPACING.xl,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
  },
  glow: {
    width: 170,
    height: 170,
    borderRadius: 85,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: SPACING.sm,
  },
  image: {
    width: 160,
    height: 160,
  },
  nickname: {
    color: COLORS.text,
    fontSize: 28,
    fontWeight: "900",
  },
  species: {
    color: COLORS.muted,
    fontSize: 14,
    fontWeight: "700",
  },
  types: {
    flexDirection: "row",
    gap: SPACING.sm,
    marginVertical: SPACING.xs,
  },
  row: {
    flexDirection: "row",
    gap: SPACING.sm + 2,
  },
  description: {
    color: COLORS.text,
    fontSize: 15,
    lineHeight: 22,
  },
  bottomBar: {
    flexDirection: "row",
    gap: SPACING.md,
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
  },
  bottomButton: {
    flex: 1,
  },
});
