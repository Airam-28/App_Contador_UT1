import React, { useState } from "react";
import { StyleSheet, Text, View, Button } from "react-native";

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const reiniciar = () => setContador(0);

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>🧮 Mi primera App Contador</Text>
      <Text style={styles.contador}>{contador}</Text>

      {contador === 10 && <Text style={styles.mensaje}>🎉 ¡Meta alcanzada!</Text>}

      <View style={styles.botones}>
        <Button title="＋" onPress={incrementar} />
        <Button title="－" onPress={decrementar} />
        <Button title="Reset" onPress={reiniciar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
  },
  titulo: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: "bold",
  },
  contador: {
    fontSize: 60,
    marginVertical: 20,
  },
  botones: {
    flexDirection: "row",
    gap: 10,
  },
  mensaje: {
    marginTop: 20,
    fontSize: 18,
    color: "#4CAF50",
    fontWeight: "600",
  },
});
