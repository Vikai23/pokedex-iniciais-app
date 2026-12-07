import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { FontAwesome6 } from "@expo/vector-icons";
import AlertBanner from "@components/AlertBanner";
import EmptyState from "@components/EmptyState";
import FilterChip from "@components/FilterChip";
import Loading from "@components/Loading";
import MemberCard from "@components/MemberCard";
import PrimaryButton from "@components/PrimaryButton";
import Screen from "@components/Screen";
import { getPokemon } from "@data/pokedex";
import { getTeam } from "@storage/team-storage";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING, TOUCH_SIZE } from "@theme/spacing";

// Imagem local que aparece quando o time está vazio
const EMPTY_IMAGE = require("@assets/images/torchic.png");

// Opções do filtro da lista
const FILTERS = [
  { value: "all", label: "Todos" },
  { value: "caught", label: "Capturados" },
  { value: "wanted", label: "Quero capturar" },
];

// Tela principal: a lista do "Meu time", com busca, filtro e o botão de adicionar
export default function HomeScreen({ navigation, route }) {
  const [team, setTeam] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Mensagem de sucesso que chega do formulário ou dos detalhes (ex: "Chama entrou no seu time!")
  const feedback = route.params?.feedback;

  async function loadTeam() {
    try {
      setError("");
      setTeam(await getTeam());
    } catch (e) {
      setError("Não deu para ler o seu time salvo no celular. Feche e abra o app de novo.");
    } finally {
      setLoading(false);
    }
  }

  // Lê o time quando a tela abre e toda vez que ela volta a aparecer
  // (depois de salvar, editar ou excluir), para a lista estar sempre atualizada
  useEffect(() => {
    const unsubscribe = navigation.addListener("focus", loadTeam);
    return unsubscribe;
  }, [navigation]);

  // A mensagem de sucesso some sozinha depois de 3 segundos
  useEffect(() => {
    if (!feedback) return;
    const timer = setTimeout(() => navigation.setParams({ feedback: null }), 3000);
    return () => clearTimeout(timer);
  }, [feedback, navigation]);

  // Botão "Pokédex" no canto do header, que abre a parte da Pokédex dos iniciais
  useEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <TouchableOpacity
          style={styles.headerButton}
          onPress={() => navigation.navigate("Generations")}
          accessibilityRole="button"
          accessibilityLabel="Abrir a Pokédex dos iniciais"
        >
          <FontAwesome6 name="book-open" size={15} color={COLORS.text} />
          <Text style={styles.headerButtonText}>Pokédex</Text>
        </TouchableOpacity>
      ),
    });
  }, [navigation]);

  // Busca pelo apelido ou pelo nome da espécie, e filtro pelo status
  const searchText = search.trim().toLowerCase();
  const visibleTeam = team.filter((member) => {
    const speciesName = getPokemon(member.speciesId).name.toLowerCase();
    const matchesSearch =
      member.nickname.toLowerCase().includes(searchText) || speciesName.includes(searchText);
    const matchesFilter = filter === "all" || member.status === filter;
    return matchesSearch && matchesFilter;
  });

  const countText =
    visibleTeam.length === team.length
      ? `${team.length} Pokémon no time`
      : `Mostrando ${visibleTeam.length} de ${team.length}`;

  if (loading) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }

  return (
    <Screen>
      <View style={styles.top}>
        {error ? <AlertBanner type="danger" message={error} /> : null}
        {/* O "key" faz a faixa aparecer de novo quando chega outra mensagem */}
        {feedback ? <AlertBanner key={feedback} type="success" message={feedback} /> : null}

        <View style={styles.searchBox}>
          <FontAwesome6 name="magnifying-glass" size={15} color={COLORS.muted} />
          <TextInput
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar pelo apelido ou pela espécie"
            placeholderTextColor={COLORS.muted}
            autoCorrect={false}
            returnKeyType="search"
            accessibilityLabel="Buscar no time"
          />
          {search ? (
            <TouchableOpacity
              onPress={() => setSearch("")}
              hitSlop={14}
              accessibilityRole="button"
              accessibilityLabel="Limpar a busca"
            >
              <FontAwesome6 name="xmark" size={15} color={COLORS.muted} />
            </TouchableOpacity>
          ) : null}
        </View>

        <View style={styles.filters}>
          {FILTERS.map((item) => (
            <FilterChip
              key={item.value}
              label={item.label}
              active={filter === item.value}
              onPress={() => setFilter(item.value)}
            />
          ))}
        </View>

        <Text style={styles.count}>{countText}</Text>
      </View>

      <FlatList
        data={visibleTeam}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <MemberCard
            member={item}
            onPress={() => navigation.navigate("MemberDetails", { memberId: item.id })}
          />
        )}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        ListEmptyComponent={
          team.length === 0 ? (
            <EmptyState
              image={EMPTY_IMAGE}
              title="Seu time está vazio"
              message="Toque em Adicionar Pokémon para cadastrar o primeiro."
            />
          ) : (
            <EmptyState
              title="Nenhum Pokémon encontrado"
              message="Tente buscar por outro nome ou mudar o filtro."
            />
          )
        }
      />

      {/* A ação principal fica embaixo, perto do polegar */}
      <View style={styles.bottomBar}>
        <PrimaryButton
          label="Adicionar Pokémon"
          icon="plus"
          onPress={() => navigation.navigate("MemberForm")}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    minHeight: TOUCH_SIZE,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: SPACING.sm,
  },
  headerButtonText: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: "700",
  },
  top: {
    gap: SPACING.md,
    paddingTop: SPACING.sm,
    paddingHorizontal: SPACING.lg,
  },
  searchBox: {
    minHeight: TOUCH_SIZE + 4,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm + 2,
    paddingHorizontal: SPACING.lg,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  searchInput: {
    flex: 1,
    paddingVertical: SPACING.md,
    color: COLORS.text,
    fontSize: 15,
  },
  filters: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  count: {
    color: COLORS.muted,
    fontSize: 13,
  },
  list: {
    flexGrow: 1,
    gap: SPACING.sm + 2,
    padding: SPACING.lg,
  },
  bottomBar: {
    paddingHorizontal: SPACING.lg,
    paddingTop: SPACING.sm,
    paddingBottom: SPACING.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    backgroundColor: COLORS.background,
  },
});
