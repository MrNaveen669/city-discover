import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Utensils, Landmark, Trees, FerrisWheel, Building2, ShoppingBag, Users } from "lucide-react-native";
import { COLORS, SHADOW } from "../theme/theme";
const icons={Utensils,Landmark,Trees,FerrisWheel,Building2,ShoppingBag,Users};

export default function CategoryPill({ item, onPress }) {
  const Icon=icons[item.icon] || Trees;
  return <TouchableOpacity activeOpacity={.85} style={styles.wrap} onPress={onPress}>
    <View style={[styles.icon,{backgroundColor:item.color}]}><Icon size={21} color={COLORS.ink}/></View>
    <Text style={styles.label}>{item.label}</Text>
  </TouchableOpacity>;
}
const styles=StyleSheet.create({
  wrap:{width:78,alignItems:"center",gap:8},
  icon:{width:58,height:58,borderRadius:20,alignItems:"center",justifyContent:"center",...SHADOW,shadowOpacity:.04},
  label:{fontSize:11,fontFamily:"DMSans_600SemiBold",color:COLORS.inkSoft}
});
