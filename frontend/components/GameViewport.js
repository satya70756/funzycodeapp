import React from "react";
import { Dimensions, Platform, StyleSheet, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export const WEB_GAME_WIDTH = 480;
const fit = (metrics) => Platform.OS === "web"
  ? { ...metrics, width: Math.min(metrics.width, WEB_GAME_WIDTH) }
  : metrics;
export const getGameWindow = () => fit(Dimensions.get("window"));
export const useGameWindow = () => fit(useWindowDimensions());

export default function GameViewport({ children }) {
  if (Platform.OS !== "web") return children;
  return (
    <LinearGradient colors={["#08192C", "#070F21", "#122842"]} style={styles.stage}>
      <View style={styles.frame}>{children}</View>
    </LinearGradient>
  );
}
const styles = StyleSheet.create({
  stage: { flex: 1, alignItems: "center", minHeight: 0, width: "100%" },
  frame: { flex: 1, width: "100%", maxWidth: WEB_GAME_WIDTH, minHeight: 0,
    backgroundColor: "#061326", overflow: "hidden", shadowColor: "#000",
    shadowOpacity: 0.35, shadowRadius: 24, shadowOffset: { width: 0, height: 0 } },
});
