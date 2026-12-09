import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { colours, global, spacing } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";
import { fileSearch } from "@/engine/tools";
import { MediaFile } from "@/engine/types";

export default function MetadataSearch() {

    const [file, setFile] = useState<MediaFile | null>(null);

    // files pinned to users evidence board - redraws when it changes
    const pinned = useGameStore((state) => state.pinned);
    
    // fetch only images out of pinned [] from game store - TEMP (should be dragged from evidence board)
    const imagesFound = caseData.files.filter((f) => pinned.includes(f.id));

    function addPin (id: string) {
        const game = useGameStore.getState();
        console.log("ACCOUNT SEARCH PAGE adding item to found list");
        game.pin(id);
        console.log(game.pinned);
    }

    function getLocation(id?: string) {
        return caseData.places.find((place) => place.id === id);
    }

    const place = getLocation(file?.placeId);
    
    return (
        <View style={global.browserContentContainer}>
            {/* Heading */}
            <Text style={global.heading}>METADATA SEARCH</Text>

            {/* TEMP - show found files */}
            <View style={{ flexDirection: "row" }}>
                {/* Show pinned image names - TEMP */}
                {imagesFound?.map((f) => (
                    <Pressable 
                        style={{ backgroundColor: colours.darkerBlue, padding: spacing.small, margin: spacing.small }} 
                        key={f.id} onPress={() => setFile(fileSearch(f.id))}>
                        <Text style={global.bodySmall}>{f.id}</Text>
                    </Pressable>
                ))}
            </View>

            {/* shown if no metadata */}
            {file && !file.isOriginal && (
                <Text style={global.bodySmall}>Metadata not found.</Text>
            )}

            {/* shows file metadata */}
            {file && file.isOriginal && file.takenAt && (
                <View style={global.placeContainer}>
                    <Text style={global.bodySmall}>Taken at: {file.takenAt}</Text>
                    {place && (
                        <Pressable onPress={() => addPin(place.id)}>
                            <Text style={global.bodySmall}>{place.line1}</Text>
                            <Text style={global.bodySmall}>{place.road}</Text>
                            <Text style={global.bodySmall}>{place.postcode}</Text>
                        </Pressable>
                    )}
                </View>
            )}
        </View>
    );
};