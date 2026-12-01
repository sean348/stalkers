import { Pressable, Text, View } from "react-native";
import { global } from '../styles/global'
import { router } from "expo-router";
import Browser from "@/features/browser";
import Phone from "@/features/phone";
import Board from "@/features/board";

export default function Game() {
  return (
    <View style={{ flex: 1 }}>
		{/* Browser container */}
		<View style={{ flex: 3, backgroundColor: "blue" }}>
			<Browser/>
		</View>
		{/* Board & Phone container */}
		<View style={{ flex: 2, backgroundColor: "red", flexDirection: "row" }}>
			{/* Board */}
			<View style={{ flex: 3 }}>
				<Board/>
			</View>
			{/* Phone */}
			<View style={{ flex: 1 }}>
				<Phone/>
				{/* Nav button ending */}
				<Pressable style={global.button} onPress={() => router.replace("/tempUITests")}>
					<Text style={global.buttonText}>Ending</Text>
				</Pressable>
			</View>
		</View>
    </View>
  );
}
