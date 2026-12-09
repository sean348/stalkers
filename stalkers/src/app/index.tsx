import { Pressable, Text, View } from "react-native";
import { global, colours } from '../styles/global'
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={global.page}>
      {/* Header */}
      <Text style={[global.heading, {color: colours.darkerBlue}]}>Landing page - shown once on first play</Text>
      {/* Nav button intro */}
      <Pressable style={global.button} onPress={() => router.replace("/intro")}>
        <Text style={global.buttonText}>Intro</Text>
      </Pressable>
    </View>
  );
}
