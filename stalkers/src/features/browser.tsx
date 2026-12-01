import { useState } from "react";
import { Pressable, Text, View, TextInput, ScrollView } from "react-native";
import { global } from '../styles/global'

import AccountsSearch from "./laptop/accountsSearch";
import MapsSearch from "./laptop/mapsSearch";
import MetadataSearch from "./laptop/metadataSearch";
import PropertySearch from "./laptop/propertySearch";
import ReverseImageSearch from "./laptop/reverseImageSearch";
import VehicleSearch from "./laptop/vehicleSearch";
import Forum from "./laptop/forum";

export default function Browser() {

  type Page = 
    "home" | 
    "accounts" | 
    "maps" | 
    "metadata" | 
    "property" | 
    "reverseImage" | 
    "vehicle" | 
    "forum";

  const [page, setPage] = useState<Page>("home");

  return (
    <View>
      {/* Heading */}
      <Text style={global.heading}>Browser</Text>

      {/* Back button */}
      {page !== "home" && (
        <View>
          <Pressable onPress={() => setPage("home")}>
            <Text>Back</Text>
          </Pressable>
        </View>
      )}

      {page === "home" && (
        <View>
          <Text style={global.subheading}>Tools</Text>
          <Pressable onPress={() => setPage("accounts")}>Accounts search</Pressable>
          <Pressable onPress={() => setPage("forum")}>Forum search</Pressable>
          <Pressable onPress={() => setPage("maps")}>maps search</Pressable>
          <Pressable onPress={() => setPage("metadata")}>metadata search</Pressable>
          <Pressable onPress={() => setPage("property")}>property search</Pressable>
          <Pressable onPress={() => setPage("reverseImage")}>reverse image search</Pressable>
          <Pressable onPress={() => setPage("vehicle")}>Vehicle search</Pressable>
        </View>
      )}

      {page === "accounts" && <AccountsSearch />}
      {page === "forum" && <Forum />}
      {page === "maps" && <MapsSearch />}
      {page === "metadata" && <MetadataSearch />}
      {page === "property" && <PropertySearch />}
      {page === "reverseImage" && <ReverseImageSearch />}
      {page === "vehicle" && <VehicleSearch />}

    </View>
  );
}