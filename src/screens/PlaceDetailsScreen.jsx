import React, { useEffect, useState } from "react";
import { Image, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, Clock3, Heart, MapPin, Navigation, Star, WalletCards } from "lucide-react-native";
import { COLORS, SHADOW } from "../theme/theme";
import { getPlace } from "../data/places";
import { getFavorites, toggleFavorite } from "../utils/storage";

export default function PlaceDetailsScreen({navigation,route}) {
 const insets = useSafeAreaInsets();
 const place=getPlace(route.params.id); const [saved,setSaved]=useState(false);
 useEffect(()=>{getFavorites().then(x=>setSaved(x.includes(place.id)))},[place.id]);
 const save=async()=>{const x=await toggleFavorite(place.id);setSaved(x.includes(place.id))};
 const directions=()=>Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.name+", "+place.area+", Raipur")}`);
 return <ScrollView style={s.screen} showsVerticalScrollIndicator={false} contentContainerStyle={{paddingBottom: Math.max(insets.bottom, 16) + 30}}>
   <View style={s.hero}><Image source={{uri:place.image}} style={s.image}/><View style={s.shade}/>
    <TouchableOpacity style={[s.circle,{left:18, top: Math.max(insets.top, 20) + 12}]} onPress={()=>navigation.goBack()}><ArrowLeft size={21} color={COLORS.ink}/></TouchableOpacity>
    <TouchableOpacity style={[s.circle,{right:18, top: Math.max(insets.top, 20) + 12}]} onPress={save}><Heart size={20} color={saved?COLORS.terracotta:COLORS.ink} fill={saved?COLORS.terracotta:"transparent"}/></TouchableOpacity>
    <View style={s.heroText}><Text style={s.badge}>{place.badge}</Text><Text style={s.title}>{place.name}</Text><Text style={s.subtitle}>{place.subtitle}</Text></View>
   </View>
   <View style={s.body}>
    <View style={s.stats}>
     <View style={s.stat}><Star size={17} color={COLORS.gold} fill={COLORS.gold}/><View><Text style={s.statStrong}>{place.rating}</Text><Text style={s.statSmall}>{place.reviews} reviews</Text></View></View>
     <View style={s.sep}/><View style={s.stat}><MapPin size={17} color={COLORS.terracotta}/><View><Text style={s.statStrong}>{place.distance}</Text><Text style={s.statSmall}>{place.area}</Text></View></View>
     <View style={s.sep}/><View style={s.stat}><WalletCards size={17} color={COLORS.olive}/><View><Text style={s.statStrong}>{place.price}</Text><Text style={s.statSmall}>Price</Text></View></View>
    </View>
    <View style={s.open}><View style={s.openDot}/><Text style={s.openStrong}>{place.open?"Open now":"Closed"}</Text><Text style={s.openText}> · {place.hours}</Text></View>
    <Text style={s.sectionEyebrow}>WHY VISIT</Text><Text style={s.heading}>{place.why}</Text><Text style={s.copy}>{place.description}</Text>
    <Text style={s.sectionEyebrow}>GOOD FOR</Text><View style={s.tags}>{place.goodFor.map(x=><View style={s.tag} key={x}><Text style={s.tagText}>{x}</Text></View>)}</View>
    <Text style={s.sectionEyebrow}>KNOW BEFORE YOU GO</Text><View style={s.tips}>{place.tips.map((x,i)=><View style={s.tip} key={x}><Text style={s.tipNo}>0{i+1}</Text><Text style={s.tipText}>{x}</Text></View>)}</View>
    <View style={s.actions}><TouchableOpacity style={s.primary} onPress={directions}><Navigation size={18} color={COLORS.cream}/><Text style={s.primaryText}>Directions</Text></TouchableOpacity><TouchableOpacity style={s.secondary} onPress={save}><Heart size={18} color={COLORS.ink}/><Text style={s.secondaryText}>{saved?"Saved":"Save"}</Text></TouchableOpacity></View>
   </View>
 </ScrollView>
}
const s=StyleSheet.create({
 screen:{flex:1,backgroundColor:COLORS.cream},hero:{height:450,position:"relative"},image:{width:"100%",height:"100%"},shade:{...StyleSheet.absoluteFillObject,backgroundColor:"rgba(20,18,15,.25)"},
 circle:{position:"absolute",top:54,width:44,height:44,borderRadius:22,backgroundColor:"rgba(255,252,247,.94)",alignItems:"center",justifyContent:"center",...SHADOW},
 heroText:{position:"absolute",left:22,right:22,bottom:28},badge:{alignSelf:"flex-start",fontSize:9,letterSpacing:1.4,fontFamily:"DMSans_700Bold",color:"#fff",backgroundColor:COLORS.terracotta,paddingHorizontal:10,paddingVertical:6,borderRadius:8,overflow:"hidden"},
 title:{fontSize:38,lineHeight:41,letterSpacing:-1.3,fontFamily:"DMSans_700Bold",color:"#fff",marginTop:10},subtitle:{fontSize:14,fontFamily:"DMSans_500Medium",color:"#E9E2D9",marginTop:3},
 body:{padding:20,paddingBottom:42},stats:{padding:15,borderRadius:22,backgroundColor:COLORS.surface,flexDirection:"row",alignItems:"center",justifyContent:"space-between",...SHADOW},
 stat:{flexDirection:"row",alignItems:"center",gap:7},statStrong:{fontSize:13,fontFamily:"DMSans_700Bold",color:COLORS.ink},statSmall:{fontSize:9,fontFamily:"DMSans_400Regular",color:COLORS.muted,marginTop:1},sep:{height:30,width:1,backgroundColor:COLORS.line},
 open:{flexDirection:"row",alignItems:"center",marginTop:20},openDot:{width:8,height:8,borderRadius:4,backgroundColor:COLORS.olive,marginRight:7},openStrong:{fontSize:12,fontFamily:"DMSans_700Bold",color:COLORS.olive},openText:{fontSize:12,fontFamily:"DMSans_400Regular",color:COLORS.muted},
 sectionEyebrow:{fontSize:9,letterSpacing:1.7,fontFamily:"DMSans_700Bold",color:COLORS.terracotta,marginTop:31,marginBottom:8},heading:{fontSize:22,lineHeight:29,fontFamily:"PlayfairDisplay_600SemiBold_Italic",color:COLORS.ink},copy:{fontSize:13,lineHeight:21,fontFamily:"DMSans_400Regular",color:COLORS.inkSoft,marginTop:11},
 tags:{flexDirection:"row",flexWrap:"wrap",gap:8},tag:{paddingHorizontal:13,paddingVertical:9,borderRadius:30,backgroundColor:COLORS.terracottaSoft},tagText:{fontSize:11,fontFamily:"DMSans_600SemiBold",color:COLORS.terracotta},
 tips:{borderRadius:20,backgroundColor:COLORS.surface,paddingHorizontal:15},tip:{minHeight:55,flexDirection:"row",alignItems:"center",gap:12,borderBottomWidth:1,borderBottomColor:COLORS.line},tipNo:{fontSize:10,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},tipText:{fontSize:12,fontFamily:"DMSans_500Medium",color:COLORS.inkSoft},
 actions:{flexDirection:"row",gap:10,marginTop:30},primary:{flex:1,height:55,borderRadius:17,backgroundColor:COLORS.ink,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:8},primaryText:{color:COLORS.cream,fontSize:13,fontFamily:"DMSans_700Bold"},secondary:{width:110,height:55,borderRadius:17,backgroundColor:COLORS.surface,borderWidth:1,borderColor:COLORS.line,flexDirection:"row",alignItems:"center",justifyContent:"center",gap:7},secondaryText:{color:COLORS.ink,fontSize:13,fontFamily:"DMSans_700Bold"}
});
