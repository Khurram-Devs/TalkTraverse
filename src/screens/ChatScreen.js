import React from 'react';
import { View, Text, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const demoMessages = [
  { id: '1', text: 'Incoming Message', incoming: true, time: '10:00 AM' },
  { id: '2', text: 'Outgoing Message', incoming: false, time: '10:01 AM' },
  { id: '3', text: 'Outgoing Message', incoming: false, time: '10:02 AM' },
  { id: '4', text: 'Incoming Message', incoming: true, time: '10:03 AM' },
  { id: '5', text: 'Incoming Message', incoming: true, time: '10:04 AM' },
  { id: '6', text: 'Outgoing Message', incoming: false, time: '10:05 AM' },
  { id: '7', text: 'Incoming Message', incoming: true, time: '10:06 AM' },
];

export default function ChatScreen() {
  const renderItem = ({ item }) => (
    <View
      className={`max-w-[75%] p-3 mb-3 rounded-xl ${
        item.incoming
          ? 'bg-black self-start'
          : 'bg-gray-800 self-end'
      }`}
    >
      <Text className="text-white">{item.text}</Text>

      <View className="flex-row items-center mt-1">
        {/* Icons */}
        <Ionicons name="mic-outline" size={12} color="white" className="mr-1" />
        <Ionicons name="globe-outline" size={12} color="white" className="mr-2" />

        {/* Timestamp */}
        <Text className="text-blue-400 text-[10px]">{item.time}</Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gray-200 p-4">
      <FlatList
        data={demoMessages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
