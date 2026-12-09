import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";

export default function Board() {

  const pinned = useGameStore((state) => state.pinned);

  console.log("EVIDENCE BOARD pinned: " + pinned);

  function drawEvidenceCard(id: string) {
    const account = caseData.accounts.find((account) => account.id === id);
    const file = caseData.files.find((file) => file.id === id);
    const post = caseData.posts.find((post) => post.id === id);
    const place = caseData.places.find((place) => place.id === id);

    if (account) {
      return (
        <View style={global.accountContainer}>
        </View>
      )
    }
    else if (file) {
      return (
        <View style={global.fileContainer}>
          {/* placeholder image description */}
          <View style={global.fileImagePlaceholder}>
            <Text style={global.bodySmall}>{file.description}</Text>
          </View>
        </View>
      )
    }
    else if (post) {
      return (
        <View style={global.postContainer}>
          {/* placeholder image description */}
          <View style={global.postImagePlaceholder}>
            <Text style={global.bodySmall}>{post.description}</Text>
          </View>
          {/* image caption */}
          <Text style={global.body}>{post.caption}</Text>
        </View>
      )
    }
    else if (place) {
      return (
        <View></View>
      )
    }
    else {
      return null;
    }
  }

  return (
    <View style={global.boardContainer}>
      {/* Evidence board header */}
      <View style={global.boardHeader}>
      </View>

      <View style={global.boardContent}>
        {/* Evicdence cards */}
        {pinned?.map((id) => (
          <View key={id}>
            {drawEvidenceCard(id)}
          </View>
        ))}
      </View>
    </View>
  );
}