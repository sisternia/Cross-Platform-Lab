import { Dimensions, Image, StyleSheet, Text, View } from "react-native";

const { width } = Dimensions.get("window");

export default function RichUI() {
  return (
    <View style={styles.container}>
      <Image
        source={require("../../assets/images/types-of-diamonds.png")}
        style={styles.image}
      />
      <Text style={styles.text}>I am rich</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
  },
  image: {
    width: 300,
    height: 200,
    resizeMode: "cover",
  },
  text: {
    fontSize: 30,
    fontWeight: "bold",
    marginTop: 20,
  },
});
