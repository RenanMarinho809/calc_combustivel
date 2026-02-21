import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";

export default function App() {
  const [alcool, setAlcool] = useState("");
  const [gasolina, setGasolina] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [resultado, setResultado] = useState("");

  function calcular() {
    if (alcool === "" || gasolina === "") {
      alert("Preencha todos os campos!");
      return;
    }

    const res = parseFloat(alcool) / parseFloat(gasolina);

    if (res < 0.7) {
      setResultado("Compensa usar Álcool");
    } else {
      setResultado("Compensa usar Gasolina");
    }

    setModalVisible(true);
  }

  return (
    <View style={styles.container}>
      <View style={styles.contentArea}>
        <Image source={require("./assets/logo.png")} style={styles.imageArea} />
        <Text style={styles.textArea}>Qual a melhor opção?</Text>
      </View>

      <View style={styles.inputsContainer}>
        <Text style={styles.textLabel}>Álcool (preço por litro):</Text>
        <TextInput placeholder="0.00" style={styles.input} />

        <Text style={styles.textLabel}>Gasolina (preço por litro):</Text>
        <TextInput placeholder="0.00" style={styles.input} />

        <TouchableOpacity style={styles.btnCalc} onPress={calcular}>
          <Text style={styles.btnCalcText}>Calcular</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#212121",
  },
  contentArea: {
    alignItems: "center",
    marginTop: "18%",
  },
  imageArea: {
    width: 200,
    height: 200,
  },
  textArea: {
    color: "#fff",
    fontSize: 25,
    marginTop: 20,
    fontWeight: "bold",
  },
  inputsContainer: {
    marginTop: 24,
    marginHorizontal: 24,
  },
  textLabel: {
    color: "#E9E9E9",
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#fff",
    padding: 8,
    borderRadius: 4,
    marginBottom: 16,
  },
  btnCalc: {
    backgroundColor: "#EF4130",
    padding: 8,
    borderRadius: 4,
    marginBottom: 16,
  },
  btnCalcText: {
    color: "#FFFFFF",
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
});
