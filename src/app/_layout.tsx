import { Stack } from "expo-router";
import { useFonts } from "expo-font";
// Importa solo los grosores que usas: cada uno pesa unos 150 KB
import { Arimo_400Regular } from "@expo-google-fonts/arimo/400Regular";
import { Arimo_600SemiBold } from "@expo-google-fonts/arimo/600SemiBold";
import { Arimo_700Bold } from "@expo-google-fonts/arimo/700Bold";
import { useSesionViewModel } from "@/viewmodels/useSesionViewModel";
import { colores } from "@/views/tema";

export default function Layout() {
  const sesion = useSesionViewModel();
  const [fuentesListas] = useFonts({
    Arimo_400Regular, Arimo_600SemiBold, Arimo_700Bold,
  });

  // Espera a la sesión guardada y a las letras antes de mostrar algo
  if (sesion.cargando || !fuentesListas) return null;

  return (
    <Stack screenOptions={{
      headerShown: false, // cada pestaña dibuja su propio encabezado
      contentStyle: { backgroundColor: colores.fondo },
    }}>
      {/* Sin sesión: solo existe la pantalla de login */}
      <Stack.Protected guard={!sesion.usuario}>
        <Stack.Screen name="login" />
      </Stack.Protected>

      {/* Con sesión: la app con su barra inferior */}
      <Stack.Protected guard={!!sesion.usuario}>
        <Stack.Screen name="(tabs)" />
      </Stack.Protected>
    </Stack>
  );
}