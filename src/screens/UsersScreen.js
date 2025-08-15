// src/screens/UsersScreen.jsx
import React, { useState } from "react";
import { View, Text, TextInput, FlatList, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const demoUsers = [
  { id: "1001", name: "Alice Johnson", friends: 12 },
  { id: "1002", name: "Bob Smith", friends: 8 },
  { id: "1003", name: "Charlie Brown", friends: 15 },
  { id: "1004", name: "David Wilson", friends: 3 },
  { id: "1005", name: "Eva Green", friends: 20 },
  { id: "1006", name: "Frank Miller", friends: 7 },
];

export default function UsersScreen() {
  const [search, setSearch] = useState("");

  const filteredUsers = demoUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.id.includes(search)
  );

  const renderUser = ({ item }) => (
    <View className="flex-row items-center justify-between bg-black rounded-xl p-3 mb-2">
      <View className="flex-row items-center space-x-3">
        <View className="relative">
          <Ionicons name="person-circle-outline" size={40} color="white" />
          <View className="absolute top-0 right-0 w-3 h-3 bg-green-500 rounded-full" />
        </View>
        <View>
          <Text className="text-white font-bold">{item.name}</Text>
          <Text className="text-gray-300 text-xs">Friends: {item.friends}</Text>
        </View>
      </View>
      <TouchableOpacity className="p-2 bg-gray-800 rounded-full">
        <Ionicons name="add" size={20} color="white" />
      </TouchableOpacity>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-100 p-4">
      {/* Search Bar */}
      <View className="flex-row items-center bg-black rounded-full p-2 mb-4">
        <Ionicons name="search" size={20} color="white" />
        <TextInput
          placeholder="Enter Name or ID..."
          placeholderTextColor="#ccc"
          value={search}
          onChangeText={setSearch}
          className="flex-1 text-white ml-2"
        />
      </View>

      {/* Users List */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={renderUser}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
