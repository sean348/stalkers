import { StyleSheet } from "react-native";
import { useFonts } from "expo-font";
import { Color } from "expo-router";

export const colours = {
  /* Monochromatic */
  offBlack: "#000025",
  darkerBlue: "#000058",
  darkBlue: "#00008B",
  blue: "#0000F1",
  highlightBlue: "#2525FF",

  pageBackground: "#13102F",

  /* Analogous */
  green: "#008B8B",
  grayBlue: "#00458B",
  purple: "#45008B",
  lightPurple: "#8B008B",

  /* Evidence board colours */
  evidenceLight: "#CEA45C",
  evidenceDark: "#AB8224",

  /* Sticky note */
  stickyLight: "#FFE680",
  stickyDark: "#E8CC65",

  /* General */
  gray: "#898989",
  white: "#F2F0EF"
}

export const spacing = {
  small: 4,
  medium: 8,
  large: 12,
  xLarge: 16,
  xxLarge: 24
}

export const global = StyleSheet.create({
  
  /* Main styles */
  heading: {
    fontSize: 42,
    fontWeight: "bold",
    color: colours.white,
    fontFamily: "Crimewave"
  },
  subheading: {
    fontSize: 18,
    fontWeight: "bold",
    color: colours.white,
    fontFamily: "Comic"
  },
  body: {
    fontSize: 13,
    color: colours.white,
    fontFamily: "Comic"
  },
  bodySmall: {
    fontSize: 10,
    color: colours.white,
    fontFamily: "Comic"
  },
  button: {
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: colours.darkerBlue,
    borderRadius: 4,
  },
  buttonText: {
    color: colours.white,
    fontSize: 13,
    fontFamily: "Comic"
  },
  buttonTextBlack: {
    color: colours.offBlack,
    fontSize: 13,
    fontFamily: "Comic"
  },

  /* Page */
  page: {
    flex: 1,
    backgroundColor: colours.offBlack,
  },

  /* Browser */
  browserContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: spacing.xxLarge,
    backgroundColor: colours.darkerBlue, /* Needs updating */
  },
  browserHeaderContainer: {
    alignSelf: "stretch",
    flexDirection: "row",
    gap: spacing.small,
    marginHorizontal: spacing.medium,
    marginTop: spacing.large,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.medium,
    backgroundColor: colours.darkBlue
  },
  browserContentContainer: {
    flex: 1,
    alignSelf: "stretch",
    marginHorizontal: spacing.medium,
    marginVertical: spacing.large,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.medium,
    backgroundColor: colours.darkBlue
  },
  browserLinksContainer: {
    flex: 1,
    gap: spacing.small,
    flexDirection: "column",
    justifyContent: "space-between",
  },
  browserLink: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: spacing.large,
    backgroundColor: colours.darkerBlue
  },
  browserSearchBar: {
    marginTop: spacing.small,
    paddingHorizontal: spacing.large,
    paddingVertical: spacing.small,
    fontSize: 13,
    color: colours.white,
    backgroundColor: colours.darkerBlue,
    fontFamily: "Comic"
  },

  /* Account */
  accountContainer: {
    marginTop: spacing.small
  },
  accountPostsContainer: {
    flexDirection: "row",
    gap: spacing.large,
    marginTop: spacing.medium
  },

  /* Post */
  postContainer: {
    width: 160,
    borderRadius: spacing.small,
    padding: spacing.medium,
    backgroundColor: colours.darkerBlue
  },
  postImagePlaceholder: {
    justifyContent: "center",
    alignItems: "center",
    height: 100,
    padding: spacing.small,
    borderRadius: spacing.small,
    backgroundColor: colours.offBlack,
    paddingBottom: spacing.small
  },

  /* Evidence board */
  boardContainer: {
    flex: 1,
    marginHorizontal: spacing.xxLarge,
    marginBottom: spacing.xxLarge,

    backgroundColor: colours.evidenceLight
  },
  boardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: spacing.medium,
    height: 36,

    backgroundColor: colours.evidenceDark
  },
  boardContent: {
    padding: spacing.medium,
    flexDirection: "row",
    gap: spacing.small
  },
  boardAddNote: {
    backgroundColor: colours.stickyDark,
    borderRadius: spacing.small,
    padding: spacing.small
  },

  /* File */
  fileContainer: {
    width: 160,
    borderRadius: spacing.small,
    padding: spacing.medium,
    backgroundColor: colours.darkerBlue
  },
  fileImagePlaceholder: {
    justifyContent: "center",
    alignItems: "center",
    height: 100,
    padding: spacing.small,
    borderRadius: spacing.small,
    backgroundColor: colours.offBlack,
    paddingBottom: spacing.small
  },

  /* Evidence card */
  deleteCard: {
    position: "absolute",
    top: 0,
    right: spacing.small,
    zIndex: 1
  },

  /* Forum */
  forumContainer: {
    backgroundColor: colours.offBlack
  },
  forumMessageContainer: {
    alignSelf: "flex-end",
    marginBottom: spacing.large,
    padding: spacing.medium
  },
  forumMessage: {
    alignSelf: "flex-end",
  },

  /* Place */
  placeContainer: {
    width: "fit-content",
    padding: spacing.medium,
    borderRadius: spacing.small,
    backgroundColor: colours.darkerBlue
  },
  propertyPlacesContainer: {
    flexDirection: "row",
    marginVertical: spacing.medium,
    gap: spacing.medium
  }
});