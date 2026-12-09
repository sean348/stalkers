import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { colours, global, spacing } from '../../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";
import { reverseImageSearch } from "@/engine/tools";
import { Post } from "@/engine/types";

export default function ReverseImageSearch() {

    const [posts, setPosts] = useState<Post[]>();

    const pinned = useGameStore((state) => state.pinned);

    // fetch only images out of pinned [] from game store - TEMP (should be dragged from evidence board)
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

            <View style={{ flexDirection: "row" }}>
                {/* Show pinned image names - TEMP */}
                {imagesFound?.map((f) => (
                    <Pressable 
                        style={{ backgroundColor: colours.darkerBlue, padding: spacing.small, margin: spacing.small }} 
                        key={f.id} onPress={() => searchPostsFromImageId(f.id)}>
                        <Text style={global.bodySmall}>{f.id}</Text>
                    </Pressable>
                ))}
            </View>

            <View style={global.accountPostsContainer}>
                {/* Show posts */}
                {posts?.map((post) => (
                    <Pressable key={post.id} style={global.postContainer} onPress={() => addPin(post.id)}>
                        {/* placeholder image description */}
                        <View style={global.postImagePlaceholder}>
                            <Text style={global.bodySmall}>{post.description}</Text>
                        </View>
                        {/* account name */}
                        <Text style={[global.bodySmall, {marginVertical: spacing.small}] }>
                            {caseData.accounts.find((account) => account.id === post.accountId)?.username}
                        </Text>
                        {/* image caption */}
                        <Text style={global.bodySmall}>{post.caption}</Text>
                    </Pressable>
                ))}
            </View>
        </View>
    );
};