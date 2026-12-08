import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Compass, Search, Heart, UserRound } from "lucide-react-native";
import { COLORS } from "../theme/theme";
import OnboardingScreen from "../screens/OnboardingScreen";
import HomeScreen from "../screens/HomeScreen";
import ExploreScreen from "../screens/ExploreScreen";
import SearchScreen from "../screens/SearchScreen";
import SavedScreen from "../screens/SavedScreen";
import ProfileScreen from "../screens/ProfileScreen";
import PlaceDetailsScreen from "../screens/PlaceDetailsScreen";

const Stack=createNativeStackNavigator(), Tab=createBottomTabNavigator();

function Tabs(){
 const insets = useSafeAreaInsets();
 const bottomPadding = Math.max(insets.bottom, 10);
 return <Tab.Navigator screenOptions={({route})=>({
  headerShown:false,
  tabBarHideOnKeyboard:true,
  tabBarStyle:{height:58 + bottomPadding,paddingTop:8,paddingBottom:bottomPadding,backgroundColor:COLORS.surface,borderTopColor:COLORS.line},
  tabBarActiveTintColor:COLORS.terracotta,tabBarInactiveTintColor:COLORS.muted,
  tabBarLabelStyle:{fontFamily:"DMSans_600SemiBold",fontSize:10},
  tabBarIcon:({color,size})=>{const Icon={Discover:Compass,Explore:Compass,Search:Search,Saved:Heart,Profile:UserRound}[route.name];return <Icon size={21} color={color}/>}
 })}>
  <Tab.Screen name="Discover" component={HomeScreen}/>
  <Tab.Screen name="Explore" component={ExploreScreen}/>
  <Tab.Screen name="Search" component={SearchScreen}/>
  <Tab.Screen name="Saved" component={SavedScreen}/>
  <Tab.Screen name="Profile" component={ProfileScreen}/>
 </Tab.Navigator>
}

export default function AppNavigator(){
 return <NavigationContainer><Stack.Navigator screenOptions={{headerShown:false,animation:"slide_from_right"}}>
  <Stack.Screen name="Onboarding" component={OnboardingScreen}/>
  <Stack.Screen name="MainTabs" component={Tabs}/>
  <Stack.Screen name="PlaceDetails" component={PlaceDetailsScreen}/>
 </Stack.Navigator></NavigationContainer>
}
