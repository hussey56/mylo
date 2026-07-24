import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { styled } from "nativewind";
import React, { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
const AnalyzeScreen = () => {
  const [value, setValue] = useState("tab1");

  return (
    <SafeAreaView className="bg-white flex-1 p-4">
      <View className="flex-row items-center justify-between px-3 py-4">
        <TouchableOpacity
          className="w-9 h-9 rounded-full bg-black items-center justify-center"
          activeOpacity={0.9}
          onPress={() => {
            router.replace("/");
          }}
        >
          <Ionicons name="arrow-back" size={22} color="white" />
        </TouchableOpacity>

        <Text className="text-2xl font-sans-semibold capitalize  text-black">
          Analyze
        </Text>

        <TouchableOpacity
          className="items-center justify-center"
          activeOpacity={0.9}
        >
          <Ionicons name="share-outline" size={24} color="black" />
        </TouchableOpacity>
      </View>

      <Tabs defaultValue="tab1" value={value} onValueChange={setValue}>
        <TabsList
          style={{
            backgroundColor: "black",
            paddingVertical: 10,
            paddingHorizontal: 8,
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            elevation: 3,
            borderRadius: 16,
          }}
        >
          <TabsTrigger
            value="tab1"
            style={{ borderRadius: 16 }}
            textStyle={
              value == "tab1" ? { color: "black" } : { color: "white" }
            }
          >
            Summary
          </TabsTrigger>
          <TabsTrigger
            value="tab2"
            style={{ borderRadius: 16 }}
            textStyle={
              value == "tab2" ? { color: "black" } : { color: "white" }
            }
          >
            Key Points
          </TabsTrigger>
          <TabsTrigger
            value="tab3"
            style={{ borderRadius: 16 }}
            textStyle={
              value == "tab3" ? { color: "black" } : { color: "white" }
            }
          >
            Threats
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1">
          <Text>Content for Tab 1</Text>
        </TabsContent>
        <TabsContent value="tab2">
          <Text>Content for Tab 2</Text>
        </TabsContent>
        <TabsContent value="tab3">
          <Text>Content for Tab 3</Text>
        </TabsContent>
      </Tabs>
    </SafeAreaView>
  );
};

export default AnalyzeScreen;
