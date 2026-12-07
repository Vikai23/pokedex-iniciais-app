import { useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import AlertBanner from "@components/AlertBanner";
import FilterChip from "@components/FilterChip";
import FormField from "@components/FormField";
import Loading from "@components/Loading";
import PrimaryButton from "@components/PrimaryButton";
import Screen from "@components/Screen";
import SpeciesPicker from "@components/SpeciesPicker";
import { createMember, getMemberById, updateMember } from "@storage/team-storage";
import { COLORS } from "@theme/colors";
import { RADIUS, SPACING } from "@theme/spacing";
import { STATUS_OPTIONS } from "@utils/member-status";
import { GAME_MAX_LENGTH, NICKNAME_MAX_LENGTH, validateMember } from "@utils/validate-member";

// Formulário do time. Serve para criar e para editar:
// se a tela recebeu um "memberId", ela abre com os dados desse Pokémon preenchidos.
export default function MemberFormScreen({ navigation, route }) {
  const memberId = route.params?.memberId;
  const isEditing = Boolean(memberId);

  // Um estado para cada campo (inputs controlados: o valor sempre vem do estado)
  const [nickname, setNickname] = useState("");
  const [speciesId, setSpeciesId] = useState(null);
  const [level, setLevel] = useState("");
  const [game, setGame] = useState("");
  const [status, setStatus] = useState("caught");
  const [shiny, setShiny] = useState(false);

  // Mensagens de erro de cada campo, e o erro ao ler ou gravar no celular
  const [errors, setErrors] = useState({});
  const [storageError, setStorageError] = useState("");
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);

  // Título do header: "Novo Pokémon" ou "Editar Pokémon"
  useEffect(() => {
    navigation.setOptions({ title: isEditing ? "Editar Pokémon" : "Novo Pokémon" });
  }, [navigation, isEditing]);

  // Na edição, preenche os campos com o que está salvo no celular
  useEffect(() => {
    if (!isEditing) return;

    async function loadMember() {
      try {
        const member = await getMemberById(memberId);
        if (member) {
          setNickname(member.nickname);
          setSpeciesId(member.speciesId);
          setLevel(String(member.level));
          setGame(member.game);
          setStatus(member.status);
          setShiny(member.shiny);
        }
      } catch (e) {
        setStorageError("Não deu para ler este Pokémon do celular.");
      } finally {
        setLoading(false);
      }
    }

    loadMember();
  }, [memberId, isEditing]);

  // Quando a pessoa mexe num campo, a mensagem de erro dele some
  function clearError(field) {
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  }

  async function save() {
    // Primeiro valida. Se tiver erro, mostra embaixo de cada campo e não salva.
    const newErrors = validateMember({ nickname, speciesId, level, game });
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    const data = {
      nickname: nickname.trim(),
      speciesId,
      level: Number(level),
      game: game.trim(),
      status,
      shiny,
    };

    setSaving(true);
    try {
      if (isEditing) {
        await updateMember(memberId, data);
        // Volta para os detalhes, que já mostram os dados novos e o aviso de sucesso
        navigation.popTo("MemberDetails", { memberId, feedback: "Alterações salvas." });
      } else {
        await createMember(data);
        navigation.popTo("Home", { feedback: `${data.nickname} entrou no seu time!` });
      }
    } catch (e) {
      setStorageError("Não deu para salvar no celular. Tente de novo.");
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }

  return (
    <Screen>
      {/* Sobe o conteúdo quando o teclado abre, para ele não cobrir os campos e o botão */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          {storageError ? <AlertBanner type="danger" message={storageError} /> : null}

          <FormField
            label="Apelido"
            value={nickname}
            onChangeText={(text) => {
              setNickname(text);
              clearError("nickname");
            }}
            placeholder="Ex: Chama"
            maxLength={NICKNAME_MAX_LENGTH}
            autoCapitalize="words"
            error={errors.nickname}
          />

          <FormField label="Espécie" error={errors.speciesId}>
            <SpeciesPicker
              selectedId={speciesId}
              onSelect={(id) => {
                setSpeciesId(id);
                clearError("speciesId");
              }}
            />
          </FormField>

          <FormField
            label="Nível"
            value={level}
            onChangeText={(text) => {
              setLevel(text);
              clearError("level");
            }}
            placeholder="De 1 a 100"
            keyboardType="number-pad"
            maxLength={3}
            error={errors.level}
          />

          <FormField
            label="Jogo"
            value={game}
            onChangeText={(text) => {
              setGame(text);
              clearError("game");
            }}
            placeholder="Ex: FireRed"
            maxLength={GAME_MAX_LENGTH}
            autoCapitalize="words"
            error={errors.game}
          />

          <FormField label="Status">
            <View style={styles.chips}>
              {STATUS_OPTIONS.map((option) => (
                <FilterChip
                  key={option.value}
                  label={option.label}
                  active={status === option.value}
                  onPress={() => setStatus(option.value)}
                />
              ))}
            </View>
          </FormField>

          <View style={styles.switchRow}>
            <View style={styles.switchTexts}>
              <Text style={styles.switchLabel}>Shiny</Text>
              <Text style={styles.switchHelp}>A versão de cor rara do Pokémon</Text>
            </View>
            <Switch
              value={shiny}
              onValueChange={setShiny}
              trackColor={{ false: COLORS.line, true: COLORS.red }}
              thumbColor={COLORS.white}
              accessibilityLabel="Pokémon shiny"
            />
          </View>

          <PrimaryButton
            label={saving ? "Salvando..." : "Salvar"}
            icon="check"
            onPress={save}
            disabled={saving}
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scroll: {
    gap: SPACING.xl,
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl * 2,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: SPACING.sm,
  },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
    padding: SPACING.lg,
    backgroundColor: COLORS.panel,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.line,
  },
  switchTexts: {
    flex: 1,
    gap: 2,
  },
  switchLabel: {
    color: COLORS.text,
    fontSize: 14,
    fontWeight: "700",
  },
  switchHelp: {
    color: COLORS.muted,
    fontSize: 13,
  },
});
