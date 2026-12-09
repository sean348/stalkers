import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../../styles/global'
import { accountSearch, getPosts } from "@/engine/tools";
import { Account, Post } from "@/engine/types";
import { useGameStore } from "@/state/gameStore";

export default function AccountsSearch() {

  // holds search text
  const [text, setText] = useState("");

  // holds account object
  const [account, setAccount] = useState<Account>();

  // holds array of posts
  const [posts, setPosts] = useState<Post[]>();

  // called when enter pressed on keyboard - called accountSearch & getPosts
  function search() {

    const accountFound = accountSearch(text);

    if (!accountFound) return null;

    setAccount(accountFound);

    const postsFound = getPosts(accountFound.id);

    if (!postsFound) return null;

    setPosts(postsFound);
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
      <Text style={global.heading}>ACCOUNTS SEARCH</Text>
			{/* Search input */}
      <TextInput 
				style={global.browserSearchBar}
				onChangeText={(text) => setText(text)}
        onSubmitEditing={search}
        placeholder="Search"
				value={text}
      />

      {/* TEMP */}
      <Text>@johnbrody67</Text>

      {/* Account */}
      {account && (
        <View style={global.accountContainer}>
          {/* Account details */}
          <Text style={global.body}>{account?.username}</Text>
          <Text style={global.body}>{account?.bio}</Text>
          <Text style={global.body}>{account?.bioLinkId}</Text>

          <View style={global.accountPostsContainer}>
            {/* Posts */}
            {posts?.map((post) => (
              <Pressable 
                key={post.id} 
                style={global.postContainer}
                onPress={() => addPin(post.id)}
              >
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
      )}
    </View>
  );
};