import "./global.css";
import { View, Text, TouchableOpacity } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import {
  createStackNavigator,
  CardStyleInterpolators,
} from "@react-navigation/stack";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { PaperProvider } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";

// Screens
import HomeScreen from "./src/screens/HomeScreen";
import ConnectionScreen from "./src/screens/ConnectionScreen";
import ChatScreen from "./src/screens/ChatScreen";
import UsersScreen from "./src/screens/UsersScreen";

const SettingsScreen = () => (
  <View className="flex-1 justify-center items-center bg-green-200">
    <Text className="text-lg font-bold">Settings Screen</Text>
  </View>
);

// Header Layout
const Header = () => (
  <View className="flex-row items-center justify-between px-4 py-2 bg-white">
    {/* Profile */}
    <TouchableOpacity className="p-2 bg-black rounded-full">
      <Ionicons name="person-outline" size={20} color="white" />
    </TouchableOpacity>

    {/* App Name */}
    <View className="px-4 py-2 bg-black rounded-full">
      <Text className="text-white font-bold">App Name</Text>
    </View>

    {/* Notification Bell */}
    <TouchableOpacity className="relative p-2 bg-black rounded-full">
      <Ionicons name="notifications-outline" size={20} color="white" />
      <View className="absolute top-1 right-1 w-2 h-2 bg-green-500 rounded-full" />
    </TouchableOpacity>
  </View>
);

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const stackScreenOptions = {
  headerShown: false,
  gestureEnabled: true,
  cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
  animationEnabled: true,
};

// Home Stack
function HomeStackScreen() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen
        name="HomeMain"
        // component={HomeScreen}
        component={ConnectionScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ChatScreen"
        component={ChatScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}

// Users Stack
function UsersStackScreen() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="UsersMain" component={UsersScreen} />
    </Stack.Navigator>
  );
}

// Settings Stack
function SettingsStackScreen() {
  return (
    <Stack.Navigator screenOptions={stackScreenOptions}>
      <Stack.Screen name="SettingsMain" component={SettingsScreen} />
    </Stack.Navigator>
  );
}

// Tabs
function Tabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        header: () => <Header />,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "black",
          borderTopWidth: 0,
          height: 60,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="home"
              size={24}
              color={focused ? "white" : "gray"}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Users"
        component={UsersStackScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <MaterialIcons
              name="groups"
              size={24}
              color={focused ? "white" : "gray"}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SettingsStackScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <Ionicons
              name="settings"
              size={24}
              color={focused ? "white" : "gray"}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

// Main App
export default function App() {
  return (
    <PaperProvider>
      <SafeAreaView className="flex-1 bg-gray-200">
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Main" component={Tabs} />
          </Stack.Navigator>
        </NavigationContainer>
        <StatusBar style="auto" />
      </SafeAreaView>
    </PaperProvider>
  );
}
