import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import GenerationScreen from "@screens/GenerationScreen";
import GenerationsScreen from "@screens/GenerationsScreen";
import HomeScreen from "@screens/HomeScreen";
import MemberDetailsScreen from "@screens/MemberDetailsScreen";
import MemberFormScreen from "@screens/MemberFormScreen";
import PokemonScreen from "@screens/PokemonScreen";
import TrainerMapScreen from "@screens/TrainerMapScreen";
import { COLORS } from "@theme/colors";

const Stack = createNativeStackNavigator();

// Cabeçalho escuro, da mesma cor do fundo das telas
const HEADER_OPTIONS = {
  headerStyle: { backgroundColor: COLORS.background },
  headerTintColor: COLORS.text,
  headerTitleStyle: { fontWeight: "bold" },
  headerShadowVisible: false,
};

// Todas as telas do app. A primeira da lista é a que abre quando o app começa.
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={HEADER_OPTIONS}>
        {/* Meu time: lista, detalhes e formulário (criar e editar) */}
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Meu time" }} />
        <Stack.Screen name="MemberDetails" component={MemberDetailsScreen} options={{ title: "Detalhes" }} />
        <Stack.Screen name="MemberForm" component={MemberFormScreen} options={{ title: "Novo Pokémon" }} />

        {/* Pokédex dos iniciais: gerações, uma geração e a ficha de um Pokémon */}
        <Stack.Screen name="Generations" component={GenerationsScreen} options={{ title: "Pokédex" }} />
        <Stack.Screen name="Generation" component={GenerationScreen} options={{ title: "Geração" }} />
        <Stack.Screen name="Pokemon" component={PokemonScreen} options={{ title: "Pokédex" }} />

        {/* O painel do treinador abre por cima da tela da geração, com ela aparecendo atrás */}
        <Stack.Group
          screenOptions={{
            presentation: "transparentModal",
            animation: "slide_from_bottom",
            headerShown: false,
          }}
        >
          <Stack.Screen name="TrainerMap" component={TrainerMapScreen} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
