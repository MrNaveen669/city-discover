import React, { useMemo, useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search, X } from "lucide-react-native";
import { COLORS } from "../theme/theme";
import { places } from "../data/places";
import PlaceCard from "../components/PlaceCard";
import EmptyState from "../components/EmptyState";

export default function SearchScreen({navigation}) {
 const insets = useSafeAreaInsets();
 const [q,setQ]=useState("");
 const results=useMemo(()=>q.trim()?places.filter(p=>(p.name+" "+p.subtitle+" "+p.area+" "+p.tags.join(" ")).toLowerCase().includes(q.toLowerCase())):[],[q]);
 return <ScrollView keyboardShouldPersistTaps="handled" style={s.screen} contentContainerStyle={[s.content, {paddingTop: Math.max(insets.top, 16) + 14, paddingBottom: 110 + insets.bottom}]}>
  <Text style={s.eyebrow}>FIND YOUR NEXT STOP</Text><Text style={s.title}>Search the city.</Text>
  <View style={s.box}><Search size={20} color={COLORS.muted}/><TextInput value={q} onChangeText={setQ} autoFocus placeholder="Try “sunset”, “food”, “temple”..." placeholderTextColor={COLORS.muted} style={s.input}/>{!!q&&<X size={18} color={COLORS.muted} onPress={()=>setQ("")}/>}</View>
  {!q?<><Text style={s.hintTitle}>Try something like</Text><View style={s.suggestions}>{["Local food","Sunset","Family","Culture","Shopping"].map(x=><Text key={x} style={s.suggestion} onPress={()=>setQ(x)}>{x}</Text>)}</View></>:results.length?results.map(p=><PlaceCard key={p.id} place={p} navigation={navigation} wide/>):<EmptyState title="No places found" text="Try a broader search or explore another category."/>}
 </ScrollView>
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.cream},content:{padding:20,paddingTop:30,paddingBottom:110},
 eyebrow:{fontSize:10,letterSpacing:1.8,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},title:{fontSize:38,fontFamily:"DMSans_700Bold",color:COLORS.ink,letterSpacing:-1.2,marginTop:4,marginBottom:24},
 box:{height:60,borderRadius:19,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",paddingHorizontal:16,gap:10,marginBottom:22},
 input:{flex:1,fontSize:14,fontFamily:"DMSans_500Medium",color:COLORS.ink},hintTitle:{fontSize:12,fontFamily:"DMSans_700Bold",color:COLORS.inkSoft,marginBottom:12},suggestions:{flexDirection:"row",flexWrap:"wrap",gap:8},suggestion:{paddingHorizontal:14,paddingVertical:10,borderRadius:30,overflow:"hidden",backgroundColor:COLORS.terracottaSoft,color:COLORS.terracotta,fontSize:12,fontFamily:"DMSans_600SemiBold"}
});
