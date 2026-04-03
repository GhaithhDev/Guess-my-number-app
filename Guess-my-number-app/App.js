import PreGameScreen from "./components/ScreenComponents/PreGameScreen";
import InGameScreen from "./components/ScreenComponents/InGameScreen";
import GameResultsScreen from "./components/ScreenComponents/GameResultsScreen";
import { useRef, useState } from "react";
import ScreenNames from "./enums/ScreenNames";

export default function App() {
  const [activeScreen, setActiveScreen] = useState(ScreenNames.PRE_GAME);
  const [mobileGuesses , setMobileGuesses] = useState([]);
  const chosenNumber = useRef();
  const currentRange = useRef([1,100]);

  function AddMobileGuess(isLower) {
    if(chosenNumber.current === undefined){
      console.warn("Cannot add a mobile guess because the chosen number is undefined.");
      return;
    }



    if (isLower !== undefined){
      const isActuallyLower = chosenNumber.current < mobileGuesses[mobileGuesses.length - 1];
      if (isLower && !isActuallyLower || !isLower && isActuallyLower) {
        console.warn("Inconsistent hint provided. The hint indicates that the number is " + (isLower ? "lower" : "higher") + " than " + mobileGuesses[mobileGuesses.length - 1] + ", but the actual chosen number is " + chosenNumber.current + ".");
        return;
      }
      //mutate range if needed
      if (isLower ) {
        currentRange.current[1] = mobileGuesses[mobileGuesses.length - 1] - 1;
      } else {
        currentRange.current[0] = mobileGuesses[mobileGuesses.length - 1] + 1;
      }
    }
   
    //get random number between lowerBound and upperBound inclusive
    const guess = Math.floor(Math.random() * (currentRange.current[1] - currentRange.current[0] + 1)) + currentRange.current[0];
    if (guess === chosenNumber.current) {
      console.log("Mobile guessed the number " + guess + " correctly!");
      ChangeActiveScreen(ScreenNames.POST_GAME);
      return;
    }
    
    setMobileGuesses([...mobileGuesses, guess]);
  }

  function OnTextInputChange(text){
    const parsedNumber = parseInt(text);
    if (isNaN(parsedNumber)) {
      console.warn("Invalid input: " + text + " is not a number.");
      return;
    }
    chosenNumber.current = parsedNumber;
  }

  function ChangeActiveScreen(screenName) {
    if (!Object.values(ScreenNames).includes(screenName)) {
      console.warn("Invalid screen name provided: " + screenName);
      return;
    }
    setActiveScreen(screenName);
  }
  function GetActiveScreenJSX() {
    if (activeScreen === ScreenNames.PRE_GAME) {
      return <PreGameScreen ChangeActiveScreen = {ChangeActiveScreen} OnTextInputChange = {OnTextInputChange} chosenNumber = {chosenNumber} mobileGuessesData = {{mobileGuesses,AddMobileGuess}} />;
    } else if (activeScreen === ScreenNames.IN_GAME) {
      return <InGameScreen ChangeActiveScreen = {ChangeActiveScreen} mobileGuessesData = {{mobileGuesses,AddMobileGuess}} chosenNumber = {chosenNumber.current} />;
    } else if (activeScreen === ScreenNames.POST_GAME) {
      return <GameResultsScreen ChangeActiveScreen = {ChangeActiveScreen} guessesCount = {mobileGuesses.length} reset = {() => {
        setMobileGuesses([]);
        currentRange.current = [1,100];
        chosenNumber.current = undefined;
      }} />;
    }
  }
  return (
    <>{GetActiveScreenJSX()}</>
  );
}
