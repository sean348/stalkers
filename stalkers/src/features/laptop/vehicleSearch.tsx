
import { Pressable, Text, View, TextInput } from "react-native";
import { useState } from "react";
import { colours, global, spacing } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { vehiclesSearch } from "@/engine/tools";
import { Vehicle } from "@/engine/types";

export default function VehicleSearch() {

    const [plate, setPlate] = useState("");
    const [vehicle, setVehicle] = useState<Vehicle | null>(null);
    const [searched, setSearched] = useState(false);

    function search() {
        setVehicle(vehiclesSearch(plate.trim().toUpperCase()));
        setSearched(true);
    }

    // add vehicle to evidence board
    function addPin(id: string) {
        const game = useGameStore.getState();
        game.pin(id);
    }

    return (
        <View style={global.browserContentContainer}>

            {/* Heading */}
            <Text style={global.heading}>VEHICLE SEARCH</Text>

            {/* Number plate search */}
            <TextInput
                style={{
                    backgroundColor: "white",
                    padding: spacing.small,
                    margin: spacing.small
                }}
                placeholder="Enter number plate"
                value={plate}
                onChangeText={setPlate}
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

            {/* No vehicle found */}
            {searched && !vehicle && (
                <Text style={global.bodySmall}>
                    Vehicle not found.
                </Text>
            )}

            {/* Show vehicle information */}
            {vehicle && (
                <View style={global.placeContainer}>

                    <Text style={global.bodySmall}>
                        Make: {vehicle.make}
                    </Text>

                    <Text style={global.bodySmall}>
                        Number plate: {vehicle.plate}
                    </Text>

                    <Text style={global.bodySmall}>
                        Colour: {vehicle.colour}
                    </Text>

                    <Text style={global.bodySmall}>
                        Logbook issued: {vehicle.logbookIssued}
                    </Text>

                    <Pressable onPress={() => addPin(vehicle.id)}>
                        <Text style={global.bodySmall}>
                            Pin to evidence board
                        </Text>
                    </Pressable>

                </View>
            )}

        </View>
    );
}
