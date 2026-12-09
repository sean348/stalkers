import { Slot } from "expo-router";
import { useFonts } from "expo-font"

export default function RootLayout() {

  const [fontsLoaded] = useFonts({
    Crimewave: require("../../assets/fonts/CrimewaveBB.ttf"),
    Comic: require("../../assets/fonts/ComicRelief-Regular.ttf")
  });

  // wait until fonts loaded
  if (!fontsLoaded) return null;

  return <Slot />;
}
