import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Compass } from "lucide-react-native";
import { COLORS } from "../theme/theme";
export default function EmptyState({title="Nothing here yet",text="Start exploring and save the places you love."}){
 return <View style={s.wrap}><View style={s.icon}><Compass size={27} color={COLORS.terracotta}/></View><Text style={s.title}>{title}</Text><Text style={s.text}>{text}</Text></View>
}
const s=StyleSheet.create({wrap:{alignItems:"center",padding:50},icon:{width:58,height:58,borderRadius:20,backgroundColor:COLORS.terracottaSoft,alignItems:"center",justifyContent:"center",marginBottom:15},title:{fontSize:18,fontFamily:"DMSans_700Bold",color:COLORS.ink},text:{textAlign:"center",marginTop:7,lineHeight:20,fontSize:13,fontFamily:"DMSans_400Regular",color:COLORS.muted}})
