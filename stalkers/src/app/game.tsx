import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'
import { router } from "expo-router";
import Browser from "@/features/browser";
import Phone from "@/features/phone";
import Board from "@/features/board";

export default function Game() {
  return (
    <View style={global.page}>
		{/* Browser container */}
		<View style={{ flex: 3 }}>
			<Browser/>
		</View>
		{/* Board & Phone container */}
		<View style={{ flex: 2, flexDirection: "row" }}>
			{/* Board */}
			<View style={{ flex: 3 }}>
				<Board/>
			</View>
			{/* Phone */}
			<View style={{ flex: 1 }}>
				<Phone/>
				{/* Nav button ending */}
				<Pressable style={global.button} onPress={() => router.replace("/intro")}>
					<Text style={global.buttonText}>Home page</Text>
				</Pressable>
			</View>
		</View>
    </View>
  );
}
