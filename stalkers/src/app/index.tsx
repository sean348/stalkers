import { Pressable, Text, View } from "react-native";
import { global, colours, spacing } from '../styles/global'
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={[global.page, {alignItems: "center"}]}>
      {/* Header */}
      <Text style={[global.heading, {paddingTop: spacing.xxLarge }]}>OPEN-SOURCE INTELLIGENCE GAME</Text>
      {/* Nav button intro */}
      <Pressable style={[global.button, {width: "fit-content"}]} onPress={() => router.replace("/intro")}>
        <Text style={[global.buttonText]}>Start</Text>
      </Pressable>
    </View>
  );
}
