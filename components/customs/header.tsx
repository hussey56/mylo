import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";

const HeaderComponent = () => {
  return (
    <View className="flex-row items-center justify-between px-3 py-4">
      <TouchableOpacity
        className="w-12 h-12 rounded-full bg-white items-center justify-center"
        activeOpacity={0.9}
      >
        <Ionicons name="person-outline" size={24} color="#ea7a535" />
      </TouchableOpacity>

      <Text className="text-2xl font-sans-extrabold uppercase  text-white">
        Mylo
      </Text>

      <TouchableOpacity
        className="w-12 h-12 rounded-full bg-white items-center justify-center"
        activeOpacity={0.9}
      >
        <Ionicons name="log-out-outline" size={24} color="#ea7a535" />
      </TouchableOpacity>
    </View>
  );
};

export default HeaderComponent;
