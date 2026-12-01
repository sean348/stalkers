import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'

export default function MetadataSearch() {
    return (
        <View>
            {/* Heading */}
            <Text style={global.heading}>Metadata search</Text>
        </View>
    );
};