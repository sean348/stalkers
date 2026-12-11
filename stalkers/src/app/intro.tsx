
import { Pressable, Text, View, ScrollView } from "react-native";
import { global, spacing } from '../styles/global'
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
            <Text style={[global.heading, { margin: spacing.xxLarge }]}>BACKSTORY</Text>

            {/* Game backstory */}
            <View style={{ padding: 20 }}>

                <Text style={global.body}>
                    You are a secret agent working for MI5.
                </Text>

                <Text style={global.body}>
                    {"\n"}On a previous mission you took out one of the crime gangs' enemy gangs but you broke international law doing it and you managed to cover it up. However one of the gang members hacked into the MI5 system and found information about what you did and how it's been covered up.
                </Text>

                <Text style={global.body}>
                    {"\n"}You are asleep in your house, and hear the house get broken into, you hear shouting and the screams of your daughter.
                </Text>

                <Text style={global.body}>
                    {"\n"}You rush into her room but it's too late, the members have taken your daughter and jumped out of the bedroom window and ran off. All you have left is a note left by the members.
                </Text>

                <Text style={global.body}>
                    {"\n"}The gang members threaten to go public with the information that you heavily broke international law if you contact the authorities about the kidnapping.
                </Text>

                <Text style={global.body}>
                    {"\n"}They say on the note that you need to bring them £10,000 within the next week or the gang members will kill your daughter and that they have taken her to an undisclosed location.
                </Text>

                <Text style={global.body}>
                    {"\n"}You grab your things, tell your wife that you will be gone for a few days to find your daughter and head out of the house.
                </Text>

            </View>

            {/* Start / Reset game */}
            <Pressable style={[global.button, {width: "fit-content", margin: spacing.xxLarge}]} onPress={() => startGame()}>
                <Text style={global.buttonText}>Start game</Text>
            </Pressable>

        </View>
    );
}
