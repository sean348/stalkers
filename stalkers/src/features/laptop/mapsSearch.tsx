
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { useState } from "react";
import { colours, global, spacing } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { mapsSearch } from "@/engine/tools";
import { Place } from "@/engine/types";

export default function MapsSearch() {

    const [road, setRoad] = useState("");
    const [places, setPlaces] = useState<Place[]>([]);
    const [searched, setSearched] = useState(false);

    function search() {
        setPlaces(mapsSearch(road.trim()));
        setSearched(true);
    }

    // add location to evidence board
    function addPin(id: string) {
        const game = useGameStore.getState();
        game.pin(id);
    }

    return (
        <View style={global.browserContentContainer}>

            {/* Heading */}
            <Text style={global.heading}>MAPS SEARCH</Text>

            {/* Road search */}
            <TextInput
                style={{
                    backgroundColor: "white",
                    padding: spacing.small,
                    margin: spacing.small
                }}
                placeholder="Enter road name"
                value={road}
                onChangeText={setRoad}
            />

            <Pressable
                style={{
                    backgroundColor: colours.darkerBlue,
                    padding: spacing.small,
                    margin: spacing.small
                }}
                onPress={search}>
                <Text style={global.bodySmall}>Search</Text>
            </Pressable>

            {/* No results */}
            {searched && places.length === 0 && (
                <Text style={global.bodySmall}>
                    Location not found.
                </Text>
            )}

            {/* Show locations */}
            <ScrollView>
                {places.map((place) => (
                    <View key={place.id} style={global.placeContainer}>

                        <Text style={global.bodySmall}>{place.name}</Text>
                        <Text style={global.bodySmall}>{place.line1}</Text>
                        <Text style={global.bodySmall}>{place.road}</Text>
                        <Text style={global.bodySmall}>{place.postcode}</Text>

                        <Pressable onPress={() => addPin(place.id)}>
                            <Text style={global.bodySmall}>
                                Pin to evidence board
                            </Text>
                        </Pressable>

                    </View>
                ))}
            </ScrollView>

        </View>
    );
}
