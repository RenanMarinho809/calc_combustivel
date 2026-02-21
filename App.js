import React, { useState } from "react";
import {
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  Modal,
} from "react-native";

import styles from "./style";

export default function App() {
  const [alcool, setAlcool] = useState("");
  const [gasolina, setGasolina] = useState("");

  const [modalVisible, setModalVisible] = useState(false);
  const [resultado, setResultado] = useState("");

  function calcular() {
    const res = parseFloat(alcool) / parseFloat(gasolina);

    if (res < 0.7) {
      setResultado("Compensa usar Álcool");
    } else {
      setResultado("Compensa usar Gasolina");
    }

    setModalVisible(true);
  }

  function limparESair() {
    setModalVisible(false);
    setAlcool("");
    setGasolina("");
  }

  return (
    <View style={styles.container}>
      <View style={styles.contentArea}>
        <Image source={require("./assets/logo.png")} style={styles.imageArea} />
        <Text style={styles.textArea}>Qual a melhor opção?</Text>
      </View>

      <View style={styles.inputsContainer}>
        <Text style={styles.textLabel}>Álcool (preço por litro):</Text>
        <TextInput
          placeholder="0.00"
          style={styles.input}
          keyBoardType="numeric"
          value={alcool}
          onChangeText={(text) => setAlcool(text)}
        />

        <Text style={styles.textLabel}>Gasolina (preço por litro):</Text>
        <TextInput
          placeholder="0.00"
          style={styles.input}
          keyBoardType="numeric"
          value={gasolina}
          onChangeText={(text) => setGasolina(text)}
        />

        <TouchableOpacity
          style={styles.btnCalc}
          onPress={calcular}
          // keyBoardType="numeric" // This property is not valid for TouchableOpacity
        >
          <Text style={styles.btnCalcText}>Calcular</Text>
        </TouchableOpacity>
      </View>

      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Image
            source={require("./assets/gas.png")}
            style={styles.imageModal}
          />

          <Text style={[styles.textAreaResult, { color: "#32bd39" }]}>
            {resultado}
          </Text>

          <View style={styles.resultArea}>
            <Text style={styles.resultTitle}>Com os preços:</Text>
            <Text style={styles.resultValue}>Álcool: R$ {alcool}</Text>
            <Text style={styles.resultValue}>Gasolina: R$ {gasolina}</Text>
          </View>

          <TouchableOpacity style={styles.btnreset} onPress={limparESair}>
            <Text style={styles.btnresetText}>Calcular novamente</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}
