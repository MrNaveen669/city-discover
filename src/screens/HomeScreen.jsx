import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, MapPin, Search, SlidersHorizontal, ArrowUpRight } from "lucide-react-native";
import { COLORS } from "../theme/theme";
import { categories } from "../data/categories";
import { places } from "../data/places";
import CategoryPill from "../components/CategoryPill";
import PlaceCard from "../components/PlaceCard";
import SectionHeader from "../components/SectionHeader";

export default function HomeScreen({navigation}) {
 const insets = useSafeAreaInsets();
 const trending=places.slice(0,4), hidden=places.filter(x=>["heritage","shopping"].includes(x.category));
 return <ScrollView style={s.screen} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom:110 + insets.bottom}}>
   <View style={[s.header, {paddingTop: Math.max(insets.top, 16) + 12}]}>
    <TouchableOpacity style={s.location}><View style={s.locationIcon}><MapPin size={16} color={COLORS.terracotta}/></View><View><Text style={s.tiny}>EXPLORING</Text><Text style={s.city}>Raipur <Text style={{color:COLORS.terracotta}}>⌄</Text></Text></View></TouchableOpacity>
    <TouchableOpacity style={s.circle}><Bell size={20} color={COLORS.ink}/><View style={s.dot}/></TouchableOpacity>
   </View>
   <View style={s.hero}>
    <Text style={s.eyebrow}>CURATED FOR YOUR DAY</Text>
    <Text style={s.title}>Where will{`\n`}Raipur take <Text style={s.italic}>you?</Text></Text>
    <Text style={s.copy}>Discover places that feel worth leaving home for.</Text>
   </View>
   <TouchableOpacity activeOpacity={.9} style={s.search} onPress={()=>navigation.navigate("Search")}>
    <Search size={20} color={COLORS.muted}/><Text style={s.searchText}>Search food, places, experiences</Text><View style={s.filter}><SlidersHorizontal size={17} color={COLORS.ink}/></View>
   </TouchableOpacity>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.categories}>
    {categories.map(c=><CategoryPill key={c.id} item={c} onPress={()=>navigation.navigate("Explore",{category:c.id})}/>)}
   </ScrollView>
   <SectionHeader eyebrow="WHAT'S HOT" title="Trending in Raipur" action="See all" onPress={()=>navigation.navigate("Explore")}/>
   <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.horizontal}>
    {trending.map(p=><PlaceCard key={p.id} place={p} navigation={navigation}/>)}
   </ScrollView>
   <View style={s.banner}>
    <View style={{flex:1}}><Text style={s.bannerSmall}>TONIGHT IN RAIPUR</Text><Text style={s.bannerTitle}>Sunset, food &{`\n`}a slow evening.</Text><Text style={s.bannerCopy}>3 handpicked ideas for after 5 PM</Text></View>
    <TouchableOpacity style={s.bannerButton} onPress={()=>navigation.navigate("Explore")}><ArrowUpRight size={21} color={COLORS.cream}/></TouchableOpacity>
   </View>
   <SectionHeader eyebrow="GO BEYOND THE OBVIOUS" title="Local discoveries"/>
   <View style={{paddingHorizontal:20}}>{hidden.map(p=><PlaceCard key={p.id} place={p} navigation={navigation} wide/>)}</View>
 </ScrollView>
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.cream},
 header:{paddingHorizontal:20,paddingTop:16,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
 location:{flexDirection:"row",alignItems:"center",gap:10},locationIcon:{width:38,height:38,borderRadius:14,backgroundColor:COLORS.terracottaSoft,alignItems:"center",justifyContent:"center"},
 tiny:{fontSize:9,letterSpacing:1.5,fontFamily:"DMSans_700Bold",color:COLORS.muted},city:{fontSize:15,fontFamily:"DMSans_700Bold",color:COLORS.ink,marginTop:1},
 circle:{width:42,height:42,borderRadius:21,backgroundColor:COLORS.surface,alignItems:"center",justifyContent:"center"},dot:{position:"absolute",right:9,top:8,width:7,height:7,borderRadius:4,backgroundColor:COLORS.terracotta,borderWidth:1.5,borderColor:COLORS.surface},
 hero:{paddingHorizontal:20,paddingTop:36},eyebrow:{fontSize:10,letterSpacing:1.8,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},
 title:{fontSize:42,lineHeight:44,letterSpacing:-1.4,fontFamily:"DMSans_700Bold",color:COLORS.ink,marginTop:8},italic:{fontFamily:"PlayfairDisplay_600SemiBold_Italic",color:COLORS.terracotta},
 copy:{fontSize:14,lineHeight:21,fontFamily:"DMSans_400Regular",color:COLORS.muted,marginTop:12},
 search:{marginHorizontal:20,marginTop:26,height:58,borderRadius:19,backgroundColor:COLORS.surface,flexDirection:"row",alignItems:"center",paddingLeft:16,gap:10,borderWidth:1,borderColor:COLORS.line},
 searchText:{flex:1,fontSize:13,fontFamily:"DMSans_500Medium",color:COLORS.muted},filter:{width:42,height:42,borderRadius:14,backgroundColor:COLORS.creamDark,alignItems:"center",justifyContent:"center",marginRight:7},
 categories:{paddingHorizontal:20,paddingTop:22,gap:9},horizontal:{paddingHorizontal:20,gap:14,paddingBottom:12},
 banner:{margin:22,marginTop:28,padding:22,borderRadius:28,backgroundColor:COLORS.ink,flexDirection:"row",alignItems:"flex-end"},
 bannerSmall:{fontSize:9,letterSpacing:1.7,fontFamily:"DMSans_700Bold",color:"#D5A58F"},bannerTitle:{fontSize:24,lineHeight:29,fontFamily:"DMSans_700Bold",color:COLORS.cream,marginTop:7},bannerCopy:{fontSize:11,fontFamily:"DMSans_400Regular",color:"#B9B3AA",marginTop:8},
 bannerButton:{width:48,height:48,borderRadius:17,backgroundColor:COLORS.terracotta,alignItems:"center",justifyContent:"center"}
});
