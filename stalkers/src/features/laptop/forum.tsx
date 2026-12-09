import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function Forum() {

  const [text, setText] = useState("");
    
  return (
    <View style={global.browserContentContainer}>
      {/* Heading */}
      <Text style={global.heading}>FORUM</Text>
      {/* Search input */}
      <TextInput 
        style={global.browserSearchBar}
        onChangeText={(text) => setText(text)}
        value={text}
      />
    </View>
  );
};