import { Stack } from "expo-router";
// import { StatusBar } from "expo-status-bar";
import { PortalHost } from "@rn-primitives/portal";
// import { NAV_THEME } from "@/lib/theme";
import "../global.css";
import { View } from "react-native";

export default function RootLayout() {
  // const colorScheme = "light";
  return (
    <>
      {/*<StatusBar style={colorScheme === "dark" ? "light" : "dark"} />*/}
      <Stack />
      <PortalHost />
    </>
  );
}
