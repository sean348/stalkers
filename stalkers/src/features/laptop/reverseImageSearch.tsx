import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";
import { reverseImageSearch } from "@/engine/tools";
import { Post } from "@/engine/types";

export default function ReverseImageSearch() {

    const [posts, setPosts] = useState<Post[]>();

    const pinned = useGameStore((state) => state.pinned);

    // fetch only images out of pinned [] from game store
    const imagesFound = caseData.files.filter((f) => pinned.includes(f.id));

    function searchPostsFromImageId(id: string) {
        const postsFound = reverseImageSearch(id);
        setPosts(postsFound);

        console.log("ACCOUNT SEARCH PAGE: " + postsFound);
    }

    function addPin (id: string) {
        const game = useGameStore.getState();

        console.log("ACCOUNT SEARCH PAGE adding item to found list");
        
        game.pin(id);

        console.log(game.pinned);
    }
    
    return (
        <View style={global.browserContentContainer}>
            {/* Heading */}
            <Text style={global.heading}>REVERSE IMAGE SEARCH</Text>

            {/* Show pinned image names */}
            {imagesFound?.map((f) => (
                <Pressable key={f.id} onPress={() => searchPostsFromImageId(f.id)}>
                    <Text style={global.bodySmall}>{f.id}</Text>
                    <Text style={global.bodySmall}>{f.description}</Text>
                </Pressable>
            ))}

            <View style={global.accountPostsContainer}>
                {/* Show posts */}
                {posts?.map((post) => (
                    <Pressable key={post.id} style={global.postContainer} onPress={() => addPin(post.id)}>
                        {/* placeholder image description */}
                        <View style={global.postImagePlaceholder}>
                            <Text style={global.bodySmall}>{post.description}</Text>
                        </View>
                        {/* image caption */}
                        <Text style={global.body}>{post.caption}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
};