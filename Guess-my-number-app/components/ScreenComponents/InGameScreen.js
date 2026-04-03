import {
  TextInput,
  View,
  Text,
  ImageBackground,
  ScrollView,
  FlatList,
} from "react-native";
import { StyleSheet } from "react-native";
import PrimaryButton from "../PrimaryButton";
import { LinearGradient } from "expo-linear-gradient";

export default function InGameScreen(props) {

  function OnHintButtonPressed(isLower){
    props.mobileGuessesData.AddMobileGuess(isLower);
  }

  function RenderPreviousGuesses(data) {
    return (
      <View style={styles.previousGuessLabel}>
        <Text style={styles.previousGuessText}>
          #{props.mobileGuessesData.mobileGuesses.length - data.index  } - {props.mobileGuessesData.mobileGuesses[props.mobileGuessesData.mobileGuesses.length - data.index -1] }
        </Text>
      </View>
    );
  }

  return (
    <LinearGradient
      colors={["#0B0F1A", "#411e0e"]}
      style={styles.inGameScreenBackground}
    >
      <ImageBackground
        style={styles.inGameScreenBackground}
        source={require("../../assets/Images/background.png")}
        resizeMode="cover"
        imageStyle={{ opacity: 0.15 }}
      >
        <View style={styles.inGameScreenContainer}>
          <View style={styles.mobileLastGuessContainer}>
            <Text style={styles.lastGuessText}>
              Was your guess{" "}
              {props.mobileGuessesData.mobileGuesses.length > 0
                ? props.mobileGuessesData.mobileGuesses[
                    props.mobileGuessesData.mobileGuesses.length - 1
                  ]
                : "N/A"}
              ?
            </Text>
          </View>
          <View style={styles.inputContainer}>
            <Text style={styles.instructionLabel}>Higher or Lower? </Text>
            <View style={styles.buttonsContainer}>
              <PrimaryButton onPress = {() => OnHintButtonPressed(false)} >Higher</PrimaryButton>
              <PrimaryButton onPress = {() => OnHintButtonPressed(true)}>Lower</PrimaryButton>
            </View>
          </View>
          <View style={styles.guessesContainer}>
            <Text style={styles.guessesLabel}>Previous Guesses:</Text>
            <FlatList
              style = {{width: "100%" }}
              
              data={props.mobileGuessesData.mobileGuesses}
              renderItem={RenderPreviousGuesses}
              keyExtractor={(item, index) => index.toString()}
            />
          </View>
        </View>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  inGameScreenBackground: {
    //backgroundColor: "#111827",
    width: "100%",
    height: "100%",

    justifyContent: "space-around",
    alignItems: "center",
  },

  inGameScreenContainer: {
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
    height: "25%",

    backgroundColor: "#1F2937",
    borderRadius: 12,

    justifyContent: "space-evenly",
    alignItems: "center",
    marginBottom: "12%",
  },

  buttonsContainer: {
    width: "90%",
    height: "40%",

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  instructionLabel: {
    width: "90%",
    height: "25%",

    borderRadius: 6,
    color: "#F9FAFB",

    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    fontSize: 18,
  },

  mobileLastGuessContainer: {
    width: "90%",
    height: "15%",

    justifyContent: "center",
    alignItems: "center",
  },

  lastGuessText: {
    color: "#E5E7EB",
    fontSize: 22,

    justifyContent: "center",
    alignItems: "center",

    paddingBottom: "12%",
  },

  guessesContainer: {
    width: "90%",
    height: "40%",

    alignItems: "center",
  },

  guessesLabel: {
    
    color: "#E5E7EB",
    marginBottom: 10,
  },

  previousGuessLabel: {
    width: "90%",
    height:30,
    alignSelf: "center",
    backgroundColor: "#1F2937",

    marginBottom: 5,

    justifyContent: "center",
    borderRadius: 6,
  },

  previousGuessText: {
    
    color: "#E5E7EB",
    textAlign: "justify",
    paddingLeft: 6,
  },
});
