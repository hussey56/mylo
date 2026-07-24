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
    <View className="bg-gray-800 w-full rounded-2xl p-4 gap-y-1 border-gray-900 border-[0.25px] overflow-hidden relative ">
      <Text className="text-gray-300 text-md font-sans-bold uppercase">
        What we offer
      </Text>
      <Text className="text-white text-xl font-sans-semibold">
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
        className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-20"
        style={{
          backgroundColor: "white",
          transform: [{ translateX: 40 }, { translateY: -20 }],
        }}
      />
      <View
        className="absolute bottom-0 left-0 w-40 h-40 rounded-full opacity-20"
        style={{
          backgroundColor: "#fafeff",
          transform: [{ translateX: -30 }, { translateY: 40 }],
        }}
      />
    </View>
  );
};

export default homeCard;
