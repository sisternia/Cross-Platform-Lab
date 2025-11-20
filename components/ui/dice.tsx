import React, { useState } from "react";
import {
  Dimensions,
  Image,
  ImageSourcePropType,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

const diceImages: Record<number, ImageSourcePropType> = {
  1: require("../../assets/images/dice1.png"),
  2: require("../../assets/images/dice2.png"),
  3: require("../../assets/images/dice3.png"),
  4: require("../../assets/images/dice4.png"),
  5: require("../../assets/images/dice5.png"),
  6: require("../../assets/images/dice6.png"),
};

export default function DiceUI() {
  const [dice1, setDice1] = useState<number>(1);
  const [dice2, setDice2] = useState<number>(1);

  const rollDice = () => {
    setDice1(Math.floor(Math.random() * 6) + 1);
    setDice2(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dice Roller</Text>

      <View style={styles.diceRow}>
        <Image source={diceImages[dice1]} style={styles.dice} />
        <Image source={diceImages[dice2]} style={styles.dice} />
      </View>

      <TouchableOpacity style={styles.button} onPress={rollDice}>
        <Text style={styles.buttonText}>Roll Dice</Text>
      </TouchableOpacity>
    </View>
  );
}

const DICE_SIZE = width * 0.33;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#83CBEB",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "white",
    marginBottom: 24,
  },
  diceRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 16,
    marginBottom: 32,
  },
  dice: {
    width: DICE_SIZE,
    height: DICE_SIZE,
    resizeMode: "contain",
  },
  button: {
    backgroundColor: "white",
    paddingHorizontal: 36,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0077AA",
  },
});
