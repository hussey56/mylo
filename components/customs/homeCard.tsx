import { Badge } from "@/components/ui/badge";
import React from "react";
import { Text, View } from "react-native";

const homeCard = () => {
  const badges = [
    "🤫 Hidden Clauses",
    "🔔 Scam patterns",
    "🚨 Legal risks",
    "⚠️ Unfair Terms",
    "🤝 Oppurtunities",
  ];
  return (
    <View className="bg-white w-full rounded-2xl p-4 gap-y-1 border-gray-900 border-[0.25px] overflow-hidden relative ">
      <Text className="text-gray-500 text-md font-sans-bold uppercase">
        What we offer
      </Text>
      <Text className="text-black text-xl font-sans-semibold">
        Upload any contract & get insights.
      </Text>
      <View className="flex-row items-center gap-2 flex-wrap mt-1">
        {badges.map((badge) => (
          <Badge
            key={badge}
            variant="secondary"
            style={{
              paddingHorizontal: 8,
              paddingVertical: 4,
            }}
            textStyle={{ fontSize: 12 }}
          >
            {badge}
          </Badge>
        ))}
      </View>
      <View
        className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10"
        style={{
          backgroundColor: "#162a2e8e",
          transform: [{ translateX: 40 }, { translateY: -20 }],
        }}
      />
      <View
        className="absolute bottom-0 left-0 w-40 h-40 rounded-full opacity-10"
        style={{
          backgroundColor: "#3c4c508b",
          transform: [{ translateX: -30 }, { translateY: 40 }],
        }}
      />
    </View>
  );
};

export default homeCard;
