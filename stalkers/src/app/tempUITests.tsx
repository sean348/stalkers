import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'
import { router } from "expo-router";

export default function Index() {
  return (
    <View style={global.centred}>
      {/* Heading */}
      <Text style={global.heading}>Ending screen</Text>
      {/* Nav button landing page */}
      <Pressable style={global.button} onPress={() => router.replace("/")}>
        <Text style={global.buttonText}>Landing page</Text>
      </Pressable>
    </View>
  );
}
