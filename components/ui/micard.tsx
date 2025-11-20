import { Ionicons } from "@expo/vector-icons";
import { Dimensions, Image, StyleSheet, Text, TextInput, View } from "react-native";

const { width } = Dimensions.get("window");

export default function MiCard() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/types-of-diamonds.png")}
        style={styles.image}
      />

      <Text style={styles.name}>Nguyễn V</Text>
      <Text style={styles.role}>Software Engineering</Text>

      <View style={styles.line} />

      <View style={styles.inputContainer}>
        <Ionicons name="call" size={24} color="white" style={styles.icon} />
        <TextInput
          value="+123 456 789"
          editable={false}
          style={styles.input}
          placeholderTextColor="#fff"
        />
      </View>

      <View style={styles.inputContainer}>
        <Ionicons name="mail" size={24} color="white" style={styles.icon} />
        <TextInput
          value="vunda.22it@vku.udn.vn"
          editable={false}
          style={styles.input}
          placeholderTextColor="#fff"
        />
      </View>
    </View>
  );
}

const IMAGE_SIZE = width * 0.45;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#83CBEB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  image: {
    width: IMAGE_SIZE,
    height: IMAGE_SIZE,
    borderRadius: IMAGE_SIZE / 2,
    marginBottom: 20,
  },
  name: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
  },
  role: {
    fontSize: 20,
    color: "white",
    marginBottom: 10,
  },
  line: {
    width: 150,
    height: 2,
    backgroundColor: "white",
    marginVertical: 15,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#70B5D4",
    width: "90%",
    borderRadius: 8,
    padding: 12,
    marginTop: 12,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    color: "white",
    fontSize: 16,
    flex: 1,
  },
});
