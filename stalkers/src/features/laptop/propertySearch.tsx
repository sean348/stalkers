import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function PropertySearch() {
    return (
        <View>
            {/* Heading */}
            <Text style={global.heading}>Property search</Text>
        </View>
    );
};