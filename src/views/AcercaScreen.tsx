import { ScrollView, StyleSheet, Text } from "react-native";
import { useAcercaViewModel } from "@/viewmodels/useAcercaViewModel";
import Tarjeta from "@/views/components/Tarjeta";
import { colores, espacio, fuente, letra } from "@/views/tema";

export default function AcercaScreen() {
  const vm = useAcercaViewModel();
  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <Text style={styles.titulo}>{vm.nombre}</Text>
      <Text style={styles.parrafo}>{vm.descripcion}</Text>

      <Text style={styles.subtitulo}>Qué datos usa</Text>
      <Tarjeta>
        {vm.campos.map((c) => (
          <Text key={c} style={styles.parrafo}>• {c}</Text>
        ))}
      </Tarjeta>

      <Text style={styles.subtitulo}>Consejos</Text>
      <Tarjeta>
        {vm.consejos.map((c, i) => (
          <Text key={c} style={styles.parrafo}>{i + 1}. {c}</Text>
        ))}
      </Tarjeta>

      <Text style={styles.version}>Versión {vm.version}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: espacio.l, gap: espacio.m },
  titulo: { fontSize: letra.grande, fontFamily: fuente.negrita,
            color: colores.primario },
  subtitulo: { fontSize: letra.titulo, fontFamily: fuente.negrita,
               color: colores.primario, marginTop: espacio.s },
  parrafo: { fontSize: letra.normal, fontFamily: fuente.normal,
             color: colores.texto, lineHeight: 24 },
  version: { fontSize: letra.chica, fontFamily: fuente.normal,
             color: colores.textoSuave, textAlign: "center",
             marginTop: espacio.l },
});