import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../styles/global'
import { profileSearch } from "@/engine/tools";
import { Account } from "@/engine/types";

export default function Browser() {

  // store typed text
  const [text, setText] = useState("");

  // searrch result
  const [account, setAccount] = useState<Account | null>();

  function search() {
    setAccount (profileSearch (text));
  }

  return (
    <View>
      {/* Heading */}
      <Text style={global.heading}>Browser</Text>

      {/* Example searchbar */}
      <View>
        <TextInput
          value={text}
          onChangeText={setText}
          onSubmitEditing={search}
          placeholder="search username @patrickkjanee"
          autoCapitalize="none"
          style={{ backgroundColor: "white", marginTop: 8 }}
        />
        <Pressable style={global.button} onPress={search}>
          <Text style={global.buttonText}>Search</Text>
        </Pressable>
      </View>
      
      {/* Example results */}
      <ScrollView style={{ marginTop: 10 }}>
        {account === null && <Text>No Profile found.</Text>}

        { account && (
          <View>
            <Text>Id: {account.id}</Text>
            <Text>PersonId: {account.personId}</Text>
            <Text>Username: {account.username}</Text>
            <Text>Bio: {account.bio}</Text>
            <Text>Platform: {account.platform}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}