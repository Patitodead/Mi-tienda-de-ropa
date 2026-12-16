import { ScrollView, StyleSheet, Text, View } from "react-native";
import { CAMPOS } from "@/models/campos";
import { usePrediccionViewModel } from "@/viewmodels/usePrediccionViewModel";
import { useSesionViewModel } from "@/viewmodels/useSesionViewModel";
import Boton from "@/views/components/Boton";
import CampoEntrada from "@/views/components/CampoEntrada";
import TarjetaResultado from "@/views/components/TarjetaResultado";
import { colores, espacio, fuente, letra } from "@/views/tema";

export default function FormularioScreen() {
  const vm = usePrediccionViewModel();
  const sesion = useSesionViewModel();
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.saludo}>Hola, {sesion.usuario?.email}</Text>
      {CAMPOS.map((c) => (
        <CampoEntrada key={c.clave} etiqueta={c.etiqueta} tipo={c.tipo}
          valor={vm.campos[c.clave]}
          alCambiar={(t) => vm.actualizar(c.clave, t)} />
      ))}
      <Boton texto="Predecir" alPresionar={vm.enviar} cargando={vm.cargando} />
      <Boton texto="Limpiar" variante="secundario" alPresionar={vm.limpiar} />
      {vm.error && <Text style={styles.error}>{vm.error}</Text>}
      {vm.resultado && (
        <View style={styles.resultado}>
          <TarjetaResultado prediccion={vm.resultado} />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: espacio.xl - 4, gap: espacio.s },
  saludo: { color: colores.textoSuave, fontFamily: fuente.normal,
            fontSize: letra.chica, marginBottom: espacio.s },
  error: { color: colores.error, fontFamily: fuente.normal },
  resultado: { marginTop: espacio.m },
  separador: { height: espacio.l },
});