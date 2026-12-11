import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'
import { Place } from "@/engine/types";
import { propertySearch } from "@/engine/tools";
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";

export default function PropertySearch() {

    const [text, setText] = useState("");

    const [places, setPlaces] = useState<Place[] | null>()

    function search() {
        setPlaces(propertySearch(text));
    }

    function addPin (id: string) {
        const game = useGameStore.getState();
        console.log("ACCOUNT SEARCH PAGE adding item to found list");
        game.pin(id);
        console.log(game.pinned);
    }

    function findOwner(id?: string) {
        return caseData.people.find((person) => person.id === id);
    }
    
    return (
        <View style={global.browserContentContainer}>
            {/* Heading */}
            <Text style={global.heading}>PROPERTY OWNERSHIP SEARCH</Text>
            {/* Search input */}
            <TextInput 
                style={global.browserSearchBar}
                onChangeText={(text) => setText(text)}
                onSubmitEditing={search}
                placeholder="Search"
                value={text}
            />
            <View style={global.propertyPlacesContainer}>
                {/* properties display */}
                {places?.map((place) => (
                    <Pressable style={global.placeContainer} key={place.id} onPress={() => addPin(place.id)}>
                        <Text style={global.bodySmall}>{place.line1}</Text>
                        <Text style={global.bodySmall}>{place.postcode}</Text>
                        <Text style={global.bodySmall}>{place.road}</Text>
                        <Text style={global.bodySmall}>Owner: {findOwner(place.ownerId)?.name ?? "n/a"}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
};