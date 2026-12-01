import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function Forum() {
    return (
        <View>
            {/* Heading */}
            <Text style={global.heading}>Forum</Text>
        </View>
    );
};