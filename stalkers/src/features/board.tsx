
import { Pressable, Text, View, TextInput, PanResponder, Animated } from "react-native";
import { useState, useRef } from "react";
import { colours, global, spacing } from '../styles/global'
import { useGameStore } from "@/state/gameStore";
import { caseData } from "@/engine/caseData";

// Sticky note
function StickyNote({ remove }: { remove: () => void }) {

  const [text, setText] = useState("");
  const position = useRef(new Animated.ValueXY()).current;

  // Allows the player to move the sticky note
  const drag = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,

      onPanResponderGrant: () => {
        position.extractOffset();
        position.setValue({ x: 0, y: 0 });
      },

      onPanResponderMove: (_, gesture) => {
        position.setValue({
          x: gesture.dx,
          y: gesture.dy
        });
      },

      onPanResponderRelease: () => {
        position.flattenOffset();
      },

      onPanResponderTerminate: () => {
        position.flattenOffset();
      }
    })
  ).current;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: 20,
        left: 20,
        width: 180,
        backgroundColor: colours.stickyLight,
        padding: 10,
        zIndex: 10,
        transform: position.getTranslateTransform()
      }}
    >

      {/* Drag the sticky note */}
      <View
        {...drag.panHandlers}
        style={{
          backgroundColor: colours.stickyDark,
          padding: 10
        }}
      >
        <Text style={{ color: "black", fontWeight: "bold", fontFamily: "Comic" }}>
          Drag Note
        </Text>
      </View>

      {/* Write inside the sticky note */}
      <TextInput
        value={text}
        onChangeText={setText}
        placeholder="Write your clue..."
        placeholderTextColor={colours.gray}
        multiline
        style={{
          fontFamily: "Comic",
          minHeight: 100,
          color: colours.offBlack,
          textAlignVertical: "top"
        }}
      />

      {/* Delete the sticky note */}
      <Pressable onPress={remove}>
        <Text style={{ color: "red", fontFamily: "Comic" }}>Delete</Text>
      </Pressable>

    </Animated.View>
  );
}

export default function Board() {

  const pinned = useGameStore((state) => state.pinned);

  // Stores the sticky notes
  const [notes, setNotes] = useState<number[]>([]);
  const nextId = useRef(0);

  // Adds a new sticky note
  function addNote() {
    const id = nextId.current++;
    setNotes((current) => [...current, id]);
  }

  // Removes a sticky note
  function removeNote(id: number) {
    setNotes((current) =>
      current.filter((note) => note !== id)
    );
  }

  function removePin(id: string) {
    console.log("BOARD pinned: " + useGameStore.getState().pinned);
    useGameStore.getState().unpin(id);
    console.log("BOARD unpin: " + useGameStore.getState().pinned);
  }

  console.log("EVIDENCE BOARD pinned: " + pinned);

  function drawEvidenceCard(id: string) {
    const account = caseData.accounts.find((account) => account.id === id);
    const file = caseData.files.find((file) => file.id === id);
    const post = caseData.posts.find((post) => post.id === id);
    const place = caseData.places.find((place) => place.id === id);

    if (account) {
      return (
        <View style={global.accountContainer}>
          {/* delete button */}
          <Pressable style={global.deleteCard} onPress={() => removePin(id)}>
            <Text style={global.bodySmall}>x</Text>
          </Pressable>
        </View>
      )
    }
    else if (file) {
      return (
        <View style={global.fileContainer}>
          {/* delete button */}
          <Pressable style={global.deleteCard} onPress={() => removePin(id)}>
            <Text style={global.bodySmall}>x</Text>
          </Pressable>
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
          {/* delete button */}
          <Pressable style={global.deleteCard} onPress={() => removePin(id)}>
            <Text style={global.bodySmall}>x</Text>
          </Pressable>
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
        </View>
      )
    }
    else if (place) {
      return (
        <View style={global.placeContainer}>
          {/* delete button */}
          <Pressable style={global.deleteCard} onPress={() => removePin(id)}>
            <Text style={global.bodySmall}>x</Text>
          </Pressable>
          <Text style={global.bodySmall}>{place.line1}</Text>
          <Text style={global.bodySmall}>{place.road}</Text>
          <Text style={global.bodySmall}>{place.postcode}</Text>
        </View>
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

        <Text style={global.subheading}>Evidence board</Text>

        {/* Add sticky note button */}
        <Pressable onPress={addNote} style={global.boardAddNote}>
          <Text style={global.buttonTextBlack}>+ Add Note</Text>
        </Pressable>

      </View>

      <View style={[
        global.boardContent,
        { position: "relative", flex: 1 }
      ]}>

        {/* Evidence cards */}
        {pinned?.map((id) => (
          <View key={id}>
            {drawEvidenceCard(id)}
          </View>
        ))}

        {/* Display sticky notes */}
        {notes.map((id) => (
          <StickyNote
            key={id}
            remove={() => removeNote(id)}
          />
        ))}

      </View>
    </View>
  );
}
