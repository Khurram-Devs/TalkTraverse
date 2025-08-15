import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

const demoUsers = [
  { id: '1', name: 'User One', lastMessage: 'Hey there!', online: true, unread: true },
  { id: '2', name: 'User Two', lastMessage: 'Let’s meet tomorrow.', online: true, unread: false },
  { id: '3', name: 'User Three', lastMessage: 'Got it!', online: false, unread: true },
  { id: '4', name: 'User Four', lastMessage: 'Call me.', online: true, unread: false },
  { id: '5', name: 'User Five', lastMessage: 'On my way.', online: false, unread: true },
  { id: '6', name: 'User Six', lastMessage: 'Thanks!', online: true, unread: false },
];

export default function HomeScreen() {
  const navigation = useNavigation();

  const handleUserPress = (user) => {
    navigation.navigate('ChatScreen', {
      userId: user.id,
      userName: user.name,
      online: user.online,
    });
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      className="flex-row items-center p-3 mb-3 bg-black rounded-xl"
      onPress={() => handleUserPress(item)}
    >
      {/* Avatar */}
      <View className="relative mr-3">
        <View className="w-10 h-10 bg-white rounded-full items-center justify-center">
          <Ionicons name="person-outline" size={20} color="black" />
        </View>
        {/* Unread indicator */}
        {item.unread && (
          <View className="absolute -top-1 -left-1 w-3 h-3 bg-red-500 rounded-full" />
        )}
      </View>

      {/* User Info */}
      <View className="flex-1">
        <Text className="text-white font-bold">{item.name}</Text>
        <Text className="text-gray-400 text-xs">{item.lastMessage}</Text>
      </View>

      {/* Online Status */}
      {item.online && (
        <View className="w-3 h-3 bg-green-500 rounded-full" />
      )}
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-200 p-4">
      <FlatList
        data={demoUsers}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
