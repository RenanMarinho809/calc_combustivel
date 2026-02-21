import { StyleSheet } from "react-native";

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
  modalContainer: {
    flex: 1,
    backgroundColor: "#212121",
  },
  imageModal: {
    width: 85,
    height: 85,
    alignSelf: "center",
    marginTop: "17%",
  },
  textAreaResult: {
    fontSize: 18,
    textAlign: "center",
    fontWeight: "bold",
    marginTop: "4%",
  },
  resultArea: {
    marginTop: 28,
  },
  resultTitle: {
    textAlign: "center",
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  resultValue: {
    marginTop: 8,
    textAlign: "center",
    color: "#fff",
  },
  btnreset: {
    borderWidth: 1,
    borderColor: "#6E2D26",
    width: "80%",
    borderRadius: 4,
    padding: 8,
    alignSelf: "center",
    marginTop: 24,
  },
  btnresetText: {
    color: "#6E2D26",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
});

export default styles;
