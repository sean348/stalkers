import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function ReverseImageSearch() {

    const [text, setText] = useState("");
    
    return (
        <View style={global.browserContentContainer}>
            {/* Heading */}
            <Text style={global.heading}>REVERSE IMAGE SEARCH</Text>
        </View>
    );
};