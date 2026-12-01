import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function ReverseImageSearch() {
    return (
        <View>
            {/* Heading */}
            <Text style={global.heading}>ReverseImage search</Text>
        </View>
    );
};