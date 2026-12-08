import React from "react";
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import { ArrowRight, MapPin } from "lucide-react-native";
import { COLORS } from "../theme/theme";

export default function OnboardingScreen({navigation}) {
 const insets = useSafeAreaInsets();
 return <ImageBackground source={{uri:"https://picsum.photos/seed/raipur-premium-city/1200/1800"}} style={s.bg}>
   <LinearGradient colors={["rgba(20,20,17,.08)","rgba(20,20,17,.2)","rgba(20,20,17,.92)"]} style={[s.overlay, {paddingTop: Math.max(insets.top, 20) + 16, paddingBottom: Math.max(insets.bottom, 16) + 20}]}>
     <View style={s.brand}><View style={s.pin}><MapPin size={18} color={COLORS.ink}/></View><Text style={s.brandText}>CITY DISCOVERY</Text></View>
     <View>
       <Text style={s.kicker}>RAIPUR · CHHATTISGARH</Text>
       <Text style={s.title}>Find the city{`\n`}worth <Text style={s.italic}>remembering.</Text></Text>
       <Text style={s.copy}>Thoughtful local picks for food, culture, nature and experiences — without the noise.</Text>
       <TouchableOpacity activeOpacity={.9} style={s.button} onPress={()=>navigation.replace("MainTabs")}>
         <Text style={s.buttonText}>Explore Raipur</Text><ArrowRight size={20} color={COLORS.ink}/>
       </TouchableOpacity>
       <Text style={s.guest}>No account needed to start exploring</Text>
     </View>
   </LinearGradient>
 </ImageBackground>
}
const s=StyleSheet.create({
 bg:{flex:1},overlay:{flex:1,paddingHorizontal:24,paddingTop:62,paddingBottom:38,justifyContent:"space-between"},
 brand:{flexDirection:"row",alignItems:"center",gap:10},pin:{width:34,height:34,borderRadius:12,backgroundColor:COLORS.cream,alignItems:"center",justifyContent:"center"},
 brandText:{fontSize:11,letterSpacing:2.2,color:"#fff",fontFamily:"DMSans_700Bold"},
 kicker:{fontSize:10,letterSpacing:2,color:"#E7D5C8",fontFamily:"DMSans_700Bold",marginBottom:12},
 title:{fontSize:47,lineHeight:51,letterSpacing:-1.6,color:"#fff",fontFamily:"DMSans_700Bold"},
 italic:{fontFamily:"PlayfairDisplay_600SemiBold_Italic",color:"#E8B49F"},
 copy:{color:"#E4DED6",fontFamily:"DMSans_400Regular",fontSize:15,lineHeight:23,marginTop:18,maxWidth:330},
 button:{marginTop:30,height:58,borderRadius:18,backgroundColor:COLORS.cream,flexDirection:"row",alignItems:"center",justifyContent:"space-between",paddingHorizontal:20},
 buttonText:{fontSize:15,fontFamily:"DMSans_700Bold",color:COLORS.ink},
 guest:{fontSize:11,color:"#C8C1B8",fontFamily:"DMSans_500Medium",textAlign:"center",marginTop:13}
});
