import React, { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { COLORS } from "../theme/theme";
import { places } from "../data/places";
import { getFavorites } from "../utils/storage";
import PlaceCard from "../components/PlaceCard";
import EmptyState from "../components/EmptyState";

export default function SavedScreen({navigation}) {
 const insets = useSafeAreaInsets();
 const [ids,setIds]=useState([]);
 useFocusEffect(useCallback(()=>{getFavorites().then(setIds)},[]));
 const saved=places.filter(x=>ids.includes(x.id));
 return <ScrollView style={s.screen} contentContainerStyle={[s.content, {paddingTop: Math.max(insets.top, 16) + 14, paddingBottom: 110 + insets.bottom}]}>
   <Text style={s.eyebrow}>YOUR COLLECTION</Text><Text style={s.title}>Saved places.</Text><Text style={s.copy}>Keep the places you want to come back to.</Text>
   {saved.length?saved.map(p=><PlaceCard key={p.id} place={p} navigation={navigation} wide/>):<EmptyState title="Your list is waiting" text="Save interesting places and they’ll stay together here."/>}
 </ScrollView>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.cream},content:{padding:20,paddingTop:30,paddingBottom:110},eyebrow:{fontSize:10,letterSpacing:1.8,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},title:{fontSize:38,fontFamily:"DMSans_700Bold",color:COLORS.ink,letterSpacing:-1.2,marginTop:4},copy:{fontSize:13,fontFamily:"DMSans_400Regular",color:COLORS.muted,marginTop:7,marginBottom:24}})
