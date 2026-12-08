import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SlidersHorizontal } from "lucide-react-native";
import { COLORS } from "../theme/theme";
import { categories } from "../data/categories";
import { places } from "../data/places";
import PlaceCard from "../components/PlaceCard";

export default function ExploreScreen({navigation,route}) {
 const insets = useSafeAreaInsets();
 const [category,setCategory]=useState(route.params?.category || "all");
 useEffect(()=>{if(route.params?.category)setCategory(route.params.category)},[route.params?.category]);
 const shown=category==="all"?places:places.filter(x=>x.category===category);
 return <ScrollView style={s.screen} contentContainerStyle={[s.content, {paddingTop: Math.max(insets.top, 16) + 14, paddingBottom: 110 + insets.bottom}]} showsVerticalScrollIndicator={false}>
   <View style={s.head}><View><Text style={s.eyebrow}>DISCOVER RAIPUR</Text><Text style={s.title}>Explore</Text></View><TouchableOpacity style={s.filter}><SlidersHorizontal size={20} color={COLORS.ink}/></TouchableOpacity></View>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.chips}>
    <TouchableOpacity style={[s.chip,category==="all"&&s.on]} onPress={()=>setCategory("all")}><Text style={[s.chipText,category==="all"&&s.onText]}>All</Text></TouchableOpacity>
    {categories.map(c=><TouchableOpacity key={c.id} style={[s.chip,category===c.id&&s.on]} onPress={()=>setCategory(c.id)}><Text style={[s.chipText,category===c.id&&s.onText]}>{c.label}</Text></TouchableOpacity>)}
   </ScrollView>
   <Text style={s.count}>{shown.length} CURATED PLACES</Text>
   {shown.map(p=><PlaceCard key={p.id} place={p} navigation={navigation} wide/>)}
 </ScrollView>
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.cream},content:{paddingHorizontal:20,paddingTop:24,paddingBottom:110},
 head:{flexDirection:"row",justifyContent:"space-between",alignItems:"center"},eyebrow:{fontSize:10,letterSpacing:1.8,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},title:{fontSize:38,fontFamily:"DMSans_700Bold",color:COLORS.ink,letterSpacing:-1.2,marginTop:3},
 filter:{width:46,height:46,borderRadius:16,backgroundColor:COLORS.surface,alignItems:"center",justifyContent:"center",borderWidth:1,borderColor:COLORS.line},
 chips:{gap:8,paddingVertical:22},chip:{paddingHorizontal:15,paddingVertical:10,borderRadius:30,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.line},on:{backgroundColor:COLORS.ink,borderColor:COLORS.ink},chipText:{fontSize:12,fontFamily:"DMSans_600SemiBold",color:COLORS.inkSoft},onText:{color:COLORS.cream},count:{fontSize:9,letterSpacing:1.5,fontFamily:"DMSans_700Bold",color:COLORS.muted,marginBottom:13}
});
