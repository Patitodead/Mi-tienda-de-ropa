import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useResumenViewModel } from "@/viewmodels/useResumenViewModel";
import Tarjeta from "@/views/components/Tarjeta";
import TarjetaDato from "@/views/components/TarjetaDato";
import { colores, espacio, fuente, letra, radio } from "@/views/tema";

export default function ResumenScreen() {
  const vm = useResumenViewModel();

  if (vm.vacio) {
    return <Text style={styles.vacio}>Haz tu primera predicción para ver tu resumen</Text>;
  }

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      {/* Dos cajas, una junto a la otra */}
      <View style={styles.fila}>
        <TarjetaDato valor={String(vm.total)} etiqueta="Predicciones" />
        <TarjetaDato valor={vm.promedioTexto} etiqueta="Confianza promedio" />
      </View>

      <Text style={styles.subtitulo}>Resultados</Text>
      <Tarjeta>
        {vm.porEtiqueta.map((c) => (
          <View key={c.etiqueta} style={styles.renglon}>
            <View style={styles.renglonTexto}>
              <Text style={styles.etiqueta}>{c.etiqueta}</Text>
              <Text style={styles.cantidad}>{c.cantidad}</Text>
            </View>
            <View style={styles.barra}>
              <View style={[styles.relleno,
                { width: `${Math.round(c.porcentaje * 100)}%` }]} />
            </View>
          </View>
        ))}
      </Tarjeta>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: { padding: espacio.l, gap: espacio.m },
  fila: { flexDirection: "row", gap: espacio.m },
  subtitulo: { fontSize: letra.titulo, fontFamily: fuente.negrita,
               color: colores.primario, marginTop: espacio.s },
  renglon: { marginBottom: espacio.m },
  renglonTexto: { flexDirection: "row", justifyContent: "space-between" },
  etiqueta: { fontFamily: fuente.media, color: colores.texto },
  cantidad: { fontFamily: fuente.normal, color: colores.textoSuave },
  barra: { height: 8, backgroundColor: colores.borde, borderRadius: radio.total,
           marginTop: espacio.xs, overflow: "hidden" },
  relleno: { height: "100%", backgroundColor: colores.acento },
  vacio: { margin: espacio.xl, fontSize: letra.normal, fontFamily: fuente.normal,
           color: colores.textoSuave, textAlign: "center" },
});