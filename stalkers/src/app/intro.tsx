import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'
import { router } from "expo-router";

import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";

function startGame() {

    // craete an instance of game store to update
    const game = useGameStore.getState();

    // resets game store
    game.reset();

    console.log("INTRO PAGE game reset found: " + game.found);
    console.log("INTRO PAGE game reset pinned: " + game.pinned);
    console.log("INTRO PAGE game reset minutes: " + game.minutes);

    console.log("INTRO PAGE adding start evidence");

    // Add starting evidence to game store
    caseData.startEvidence.forEach((s) => {
        console.log("INTRO PAGE starting evidence: " + s);
        console.log("INTRO PAGE starting evidence ids: " + s.id);
        game.pin(s.id);
    });

    // checks from actual game store rather then copy to check real updated state
    console.log("INTRO PAGE game found: " + useGameStore.getState().pinned);

    // nav to the game page
    router.replace("/game");
}

export default function Intro() {
	return (
    <View style={global.page}>
      {/* Heading */}
      <Text style={global.heading}>Intro page - Shows backstory</Text>

      {/* Start / Reset game */}
      <Pressable style={global.button} onPress={() => startGame()}>
        <Text style={global.buttonText}>Start game</Text>
      </Pressable>
  	</View>
  );
}
