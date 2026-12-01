import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'

export default function Board() {
  return (
    <View>
      {/* Heading */}
      <Text style={global.heading}>Board</Text>
    </View>
  );
}