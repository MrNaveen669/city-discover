import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS } from "../theme/theme";

export default function SectionHeader({ title, eyebrow, action, onPress }) {
  return (
    <View style={styles.row}>
      <View>
        {!!eyebrow && <Text style={styles.eyebrow}>{eyebrow}</Text>}
        <Text style={styles.title}>{title}</Text>
      </View>
      {!!action && <TouchableOpacity onPress={onPress}><Text style={styles.action}>{action}</Text></TouchableOpacity>}
    </View>
  );
}
const styles = StyleSheet.create({
  row:{paddingHorizontal:20, marginTop:28, marginBottom:14, flexDirection:"row", alignItems:"flex-end", justifyContent:"space-between"},
  eyebrow:{fontSize:10, letterSpacing:1.8, fontFamily:"DMSans_700Bold", color:COLORS.terracotta, marginBottom:4},
  title:{fontSize:23, fontFamily:"DMSans_700Bold", color:COLORS.ink, letterSpacing:-.6},
  action:{fontSize:13, fontFamily:"DMSans_700Bold", color:COLORS.terracotta}
});
