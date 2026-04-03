import { TextInput, View, Text, ImageBackground } from "react-native";
import { StyleSheet } from "react-native";
import PrimaryButton from "../PrimaryButton";
import { LinearGradient } from "expo-linear-gradient";

import ScreenNames from "../../enums/ScreenNames";
export default function GameResultsScreen(props) {

  function OnRestartPressed(){
    console.log("Restarting the game...");
    props.reset();
    props.ChangeActiveScreen(ScreenNames.PRE_GAME);
  }
  
  return (
    <LinearGradient
      colors={["#0B0F1A", "#411e0e"]}
      style={styles.preGameScreenBackground}
    >
      <ImageBackground
        style={styles.preGameScreenBackground}
        source={require("../../assets/Images/background.png")}
        resizeMode="cover"
        imageStyle={{ opacity: 0.15 }}
      >
        <View style={styles.preGameScreenContainer}>
          <View style={styles.instructionsContainer}>
            <Text style={styles.instructionsText}>Results</Text>
          </View>
          <View style={styles.inputContainer}>
            <Text
              style={styles.instructionsText}
            >
                NPC guessed your number in {props.guessesCount} guesses!
            </Text>
            <View style={styles.buttonsContainer}>
              <PrimaryButton onPress={OnRestartPressed}>Restart</PrimaryButton>
            </View>
          </View>
        </View>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  preGameScreenBackground: {
    //backgroundColor: "#111827",
    width: "100%",
    height: "100%",

    justifyContent: "space-around",
    alignItems: "center",
  },

  preGameScreenContainer: {
    //size
    width: "70%",
    height: "55%",

    //looks
    borderRadius: 12,
    backgroundColor: "#111827",
    borderColor: "#2A2A2A",
    borderWidth: 1,
    elevation: 4, //shadow for android
    //shadow for ios
    shadowColor: "black",
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 6,
    shadowOpacity: 0.25,

    //children
    justifyContent: "center",
    alignItems: "center",
  },

  inputContainer: {
    width: "80%",
    height: "30%",

    justifyContent: "center",
    alignItems: "center",
  },

  buttonsContainer: {
    width: "90%",
    height: "40%",

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  textInput: {
    width: "90%",
    height: "25%",

    borderRadius: 6,
    backgroundColor: "#1F2937",
    color: "#F9FAFB",

    alignItems: "center",
    justifyContent: "center",
  },

  instructionsContainer: {
    width: "90%",
    height: "15%",

    justifyContent: "center",
    alignItems: "center",
  },

  instructionsText: {
    color: "#E5E7EB",
    fontSize: 18,

    justifyContent: "center",
    alignItems: "center",
  },
});
