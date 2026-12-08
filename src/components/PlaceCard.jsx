import React, { useEffect, useState } from "react";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Heart, MapPin, Star } from "lucide-react-native";
import { COLORS, RADIUS, SHADOW } from "../theme/theme";
import { getFavorites, toggleFavorite } from "../utils/storage";

export default function PlaceCard({ place, navigation, wide=false }) {
  const [saved,setSaved]=useState(false);
  useEffect(()=>{getFavorites().then(x=>setSaved(x.includes(place.id)))},[place.id]);
  const save=async()=>{const next=await toggleFavorite(place.id);setSaved(next.includes(place.id))};

  return <TouchableOpacity activeOpacity={.92} style={[styles.card,wide&&styles.wide]} onPress={()=>navigation.navigate("PlaceDetails",{id:place.id})}>
    <View style={[styles.imageWrap,wide&&styles.wideImage]}>
      <Image source={{uri:place.image}} style={styles.image}/>
      {!!place.badge && <View style={styles.badge}><Text style={styles.badgeText}>{place.badge}</Text></View>}
      <TouchableOpacity style={styles.heart} onPress={(e)=>{e.stopPropagation?.();save()}}>
        <Heart size={18} color={saved?COLORS.terracotta:COLORS.ink} fill={saved?COLORS.terracotta:"transparent"}/>
      </TouchableOpacity>
    </View>
    <View style={styles.body}>
      <View style={styles.titleRow}><Text numberOfLines={1} style={styles.title}>{place.name}</Text><View style={styles.rating}><Star size={13} color={COLORS.gold} fill={COLORS.gold}/><Text style={styles.ratingText}>{place.rating}</Text></View></View>
      <Text style={styles.subtitle}>{place.subtitle}</Text>
      <View style={styles.meta}><MapPin size={13} color={COLORS.muted}/><Text style={styles.metaText}>{place.area} · {place.distance}</Text></View>
    </View>
  </TouchableOpacity>
}
const styles=StyleSheet.create({
  card:{width:274,backgroundColor:COLORS.surface,borderRadius:RADIUS.lg,overflow:"hidden",...SHADOW},
  wide:{width:"100%",marginBottom:16},
  imageWrap:{height:178,position:"relative",backgroundColor:COLORS.creamDark},
  wideImage:{height:210},
  image:{width:"100%",height:"100%"},
  badge:{position:"absolute",left:12,top:12,backgroundColor:"rgba(36,35,31,.82)",paddingHorizontal:9,paddingVertical:6,borderRadius:8},
  badgeText:{color:"#fff",fontSize:9,letterSpacing:1.1,fontFamily:"DMSans_700Bold"},
  heart:{position:"absolute",right:12,top:12,width:38,height:38,borderRadius:19,backgroundColor:"rgba(255,252,247,.94)",alignItems:"center",justifyContent:"center"},
  body:{padding:15},
  titleRow:{flexDirection:"row",alignItems:"center",gap:8},
  title:{flex:1,fontSize:17,fontFamily:"DMSans_700Bold",color:COLORS.ink},
  rating:{flexDirection:"row",alignItems:"center",gap:3},
  ratingText:{fontSize:12,fontFamily:"DMSans_700Bold",color:COLORS.ink},
  subtitle:{fontSize:12,fontFamily:"DMSans_500Medium",color:COLORS.terracotta,marginTop:3},
  meta:{flexDirection:"row",alignItems:"center",gap:4,marginTop:10},
  metaText:{fontSize:11,fontFamily:"DMSans_500Medium",color:COLORS.muted}
});
