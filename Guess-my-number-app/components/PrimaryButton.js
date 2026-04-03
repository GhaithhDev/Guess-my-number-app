import { View, Text, StyleSheet, Pressable } from "react-native";

export default function PrimaryButton(props) {
  return (
    <Pressable 
    style={(pressData) => pressData.pressed? [styles.pressedButton,styles.buttonContainer] : styles.buttonContainer}
    android_ripple={{color: "#e88239"}}
    onPress={props.onPress}
     >
      <Text style= {styles.buttonText} >{props.children}</Text>
    </Pressable>
    
  );
}

const styles = StyleSheet.create({
  buttonContainer: {
    backgroundColor: "#F97316",
    
    borderRadius: 6,
    width: "40%",
    height: "30",

    alignItems: "center",
    justifyContent: "center",
  },

  pressedButton: {
    opacity: 0.75,
  },
  
  buttonText: {
    color: "#0B0F1A",
  }
});
