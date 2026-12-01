import { StyleSheet } from "react-native";

export const colours = {
  heading: "#000",
  buttonBackground: "#111",
  buttonText: "#FFF",

  maroon: "#800000"
}

export const global = StyleSheet.create({
  centred: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center"
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: colours.heading
  },
  subheading: {
    fontSize: 18,
    fontWeight: "bold",
    color: colours.heading
  },
  button: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: colours.buttonBackground,
    borderRadius: 4
  },
  buttonText: {
    color: colours.buttonText
  }
});