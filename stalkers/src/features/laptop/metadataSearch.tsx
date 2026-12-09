import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function MetadataSearch() {

    const [text, setText] = useState("");
    
    return (
        <View style={global.browserContentContainer}>
            {/* Heading */}
            <Text style={global.heading}>METADATA SEARCH</Text>
        </View>
    );
};