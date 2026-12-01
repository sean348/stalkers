import { Pressable, Text, View } from "react-native";
import { global, colours } from '../styles/global'
import { router } from "expo-router";

export default function Intro() {
	return (
    <View style={global.centred}>
      {/* Heading */}
      <Text style={global.heading}>Intro page - Shows backstory</Text>
      {/* Nav button game */}
      <Pressable style={global.button} onPress={() => router.replace("/game")}>
          <Text style={global.buttonText}>Game</Text>
      </Pressable>
  	</View>
  );
}
