import React from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, Heart, Map, Settings, UserRound, Bell } from "lucide-react-native";
import { COLORS } from "../theme/theme";
const rows=[[Heart,"Saved places"],[Map,"My city"],[Bell,"Notifications"],[Settings,"Preferences"]];
export default function ProfileScreen(){
 const insets = useSafeAreaInsets();
 return <ScrollView style={s.screen} contentContainerStyle={[s.content, {paddingTop: Math.max(insets.top, 16) + 14, paddingBottom: 110 + insets.bottom}]}>
  <Text style={s.eyebrow}>YOUR SPACE</Text><Text style={s.title}>Profile</Text>
  <View style={s.profile}><View style={s.avatar}><UserRound size={28} color={COLORS.terracotta}/></View><View style={{flex:1}}><Text style={s.name}>Guest Explorer</Text><Text style={s.sub}>Raipur · Discover at your pace</Text></View></View>
  <View style={s.menu}>{rows.map(([Icon,label],i)=><TouchableOpacity key={label} style={[s.row,i===rows.length-1&&{borderBottomWidth:0}]}><View style={s.rowIcon}><Icon size={18} color={COLORS.ink}/></View><Text style={s.rowText}>{label}</Text><ChevronRight size={18} color={COLORS.muted}/></TouchableOpacity>)}</View>
  <View style={s.note}><Text style={s.noteTitle}>Built for discovery first.</Text><Text style={s.noteText}>Account, reviews and personalized recommendations can be connected when the backend phase begins.</Text></View>
 </ScrollView>
}
const s=StyleSheet.create({screen:{flex:1,backgroundColor:COLORS.cream},content:{padding:20,paddingTop:30,paddingBottom:110},eyebrow:{fontSize:10,letterSpacing:1.8,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},title:{fontSize:38,fontFamily:"DMSans_700Bold",color:COLORS.ink,letterSpacing:-1.2,marginTop:4},profile:{marginTop:24,padding:18,borderRadius:24,backgroundColor:COLORS.ink,flexDirection:"row",alignItems:"center",gap:14},avatar:{width:56,height:56,borderRadius:20,backgroundColor:COLORS.terracottaSoft,alignItems:"center",justifyContent:"center"},name:{fontSize:17,fontFamily:"DMSans_700Bold",color:COLORS.cream},sub:{fontSize:11,fontFamily:"DMSans_400Regular",color:"#B9B3AA",marginTop:4},menu:{marginTop:20,borderRadius:24,backgroundColor:COLORS.surface,paddingHorizontal:15},row:{height:65,flexDirection:"row",alignItems:"center",borderBottomWidth:1,borderBottomColor:COLORS.line,gap:12},rowIcon:{width:36,height:36,borderRadius:12,backgroundColor:COLORS.creamDark,alignItems:"center",justifyContent:"center"},rowText:{flex:1,fontSize:13,fontFamily:"DMSans_600SemiBold",color:COLORS.ink},note:{marginTop:20,padding:18,borderRadius:22,backgroundColor:COLORS.terracottaSoft},noteTitle:{fontSize:14,fontFamily:"DMSans_700Bold",color:COLORS.terracotta},noteText:{fontSize:12,lineHeight:19,fontFamily:"DMSans_400Regular",color:COLORS.inkSoft,marginTop:6}})
