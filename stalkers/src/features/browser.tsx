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
    <View style={global.browserContainer}>

      <View style={global.browserHeaderContainer}>
        {/* Back button */}
        {page !== "home" && (
          <View>
            <Pressable onPress={() => setPage("home")}>
              <Text style={global.body}>Back</Text>
            </Pressable>
          </View>
        )}
        {/* Url */}
        <Text style={global.body}>https://{page}</Text>
      </View>

      {page === "home" && (
        <View style={global.browserContentContainer}>

          <Text style={global.heading}>OPEN SOURCE INTELLIGENCE TOOLS</Text>

          <View style={global.browserLinksContainer}>
            <Pressable onPress={() => setPage("reverseImage")} style={global.browserLink}>
              <Text style={global.body}>Reverse image search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("accounts")} style={global.browserLink}>
              <Text style={global.body}>Accounts search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("forum")} style={global.browserLink}>
              <Text style={global.body}>Forum search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("maps")} style={global.browserLink}>
              <Text style={global.body}>Maps search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("metadata")} style={global.browserLink}>
              <Text style={global.body}>Metadata search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("property")} style={global.browserLink}>
              <Text style={global.body}>Property ownership search</Text>
            </Pressable>
            <Pressable onPress={() => setPage("vehicle")} style={global.browserLink}>
              <Text style={global.body}>Vehicle search</Text>
            </Pressable>
          </View>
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