import React from "react";
import { ActivityIndicator, View } from "react-native";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import {
  useFonts as useDMSans,
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold
} from "@expo-google-fonts/dm-sans";
import {
  useFonts as usePlayfair,
  PlayfairDisplay_600SemiBold_Italic
} from "@expo-google-fonts/playfair-display";
import AppNavigator from "./src/navigation/AppNavigator";
import { COLORS } from "./src/theme/theme";

export default function App(){
 const [dm]=useDMSans({DMSans_400Regular,DMSans_500Medium,DMSans_600SemiBold,DMSans_700Bold});
 const [pf]=usePlayfair({PlayfairDisplay_600SemiBold_Italic});
 if(!dm||!pf)return <View style={{flex:1,backgroundColor:COLORS.cream,alignItems:"center",justifyContent:"center"}}><ActivityIndicator color={COLORS.terracotta}/></View>;
 return <SafeAreaProvider><StatusBar style="dark"/><AppNavigator/></SafeAreaProvider>;
}
