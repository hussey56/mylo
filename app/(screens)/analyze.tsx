import { useAnalysisStore } from "@/store/analyze-store";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import { styled } from "nativewind";
import React, { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);

const RiskItem = ({
  risk,
}: {
  risk: {
    severity: string;
    clause: string;
    ref: string;
    explanation: string;
  };
}) => {
  const [open, setOpen] = useState(false);

  return (
    <View className="mb-4 rounded-2xl bg-white overflow-hidden border-b border-gray-200">
      <Pressable
        onPress={() => setOpen(!open)}
        className="flex-row items-center justify-between py-5 px-2"
      >
        <View className="flex-row items-start ">
          <MaterialIcons
            name={open ? "keyboard-arrow-up" : "keyboard-arrow-right"}
            size={20}
            color="gray"
          />
          <View className="ml-2">
            <Text className="text-lg font-semibold">{risk.clause}</Text>

            <Text className="text-gray-500">{risk.ref}</Text>
          </View>
        </View>

        <View className="flex-row items-center">
          <View
            className={`rounded-full px-3 py-1 ${risk.severity === "high" ? "bg-red-500" : risk.severity === "medium" ? "bg-orange-500" : "bg-gray-500"}`}
          >
            <Text className="font-semibold text-white uppercase">
              {risk.severity}
            </Text>
          </View>
        </View>
      </Pressable>

      {open && (
        <View className="border-t border-gray-100 p-5">
          <Text className="leading-6 text-gray-600">{risk.explanation}</Text>
        </View>
      )}
    </View>
  );
};
const AnalyzeScreen = () => {
  const [tab, setTab] = useState("Summary");
  const { contractType, fileName, result } = useAnalysisStore();
  if (result) {
    return (
      <SafeAreaView className="bg-white flex-1 p-4">
        <View className="flex-row items-center justify-between px-3 py-4">
          <TouchableOpacity
            className="w-9 h-9 rounded-full bg-black items-center justify-center"
            activeOpacity={0.9}
            onPress={() => router.replace("/")}
          >
            <Ionicons name="arrow-back" size={22} color="white" />
          </TouchableOpacity>

          <Text className="text-2xl font-sans-semibold capitalize  text-gray-900">
            Analysis
          </Text>

          <TouchableOpacity
            className="items-center justify-center"
            activeOpacity={0.9}
          >
            <Ionicons name="share-outline" size={24} color="black" />
          </TouchableOpacity>
        </View>
        <View className="px-3 mt-3 mb-1">
          <Text className="text-xl font-sans-semibold text-gray-800 capitalize">
            {contractType ?? "Contract"} Contract
          </Text>
          <Text className="text-md font-sans-medium text-black">
            {fileName ?? "File_Name.pdf"}
          </Text>
        </View>
        <View className="mt-4  mb-3  rounded-2xl shadow-md  bg-gray-800 p-4">
          <Text className="font-sans-bold text-xl text-start mb-4 uppercase text-white">
            Risks Severity
          </Text>
          <View className="flex-row items-center justify-around">
            <View className="items-center">
              <View className="h-16 w-16 items-center justify-center rounded-full border-6 border-red-600 bg-white">
                <Text className="text-2xl font-bold text-red-600">
                  {result.risks.filter((i) => i.severity == "high").length}
                </Text>
              </View>

              <Text className="mt-2 text-lg font-sans-semibold text-center text-gray-200">
                High
              </Text>
            </View>
            <View className="items-center">
              <View className="h-16 w-16 items-center justify-center rounded-full border-6 border-orange-400 bg-white">
                <Text className="text-2xl font-bold text-orange-400">
                  {result.risks.filter((i) => i.severity == "medium").length}
                </Text>
              </View>

              <Text className="mt-2 text-lg font-sans-semibold text-center text-gray-200">
                Medium
              </Text>
            </View>
            <View className="items-center">
              <View className="h-16 w-16 items-center justify-center rounded-full border-6 border-gray-400 bg-white">
                <Text className="text-2xl font-bold text-gray-400">
                  {result.risks.filter((i) => i.severity == "low").length}
                </Text>
              </View>

              <Text className="mt-2 text-lg font-sans-semibold text-center text-gray-200">
                Low
              </Text>
            </View>
          </View>
        </View>
        <View className=" pt-2 flex-row items-center justify-between mb-2">
          <View className="flex flex-row items-center w-100 bg-white rounded-xl p-2">
            <TouchableOpacity
              onPress={() => setTab("Summary")}
              className={`px-3 py-2 rounded-lg ${tab == "Summary" ? "bg-black" : "bg-transparent"}  `}
            >
              <Text
                className={`font-sans-semibold text-lg ${tab == "Summary" ? "text-white" : "text-black"}`}
              >
                Summary
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setTab("Highlights")}
              className={`px-3 py-2 rounded-lg ${tab == "Highlights" ? "bg-black" : "bg-transparent"}  `}
            >
              <Text
                className={`font-sans-semibold text-lg ${tab == "Highlights" ? "text-white" : "text-black"}`}
              >
                Highlights
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setTab("Risks")}
              className={`px-3 py-2 rounded-lg ${tab == "Risks" ? "bg-black" : "bg-transparent"}  `}
            >
              <Text
                className={`font-sans-semibold text-lg ${tab == "Risks" ? "text-white" : "text-black"}`}
              >
                Threats
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        {tab === "Summary" && (
          <>
            <ScrollView
              className="rounded-3xl bg-white py-2 px-3 flex-1"
              contentContainerStyle={{ paddingBottom: 50 }}
              showsVerticalScrollIndicator={false}
            >
              <Text className="text-3xl font-bold mb-2">Explanation</Text>

              <Text className="leading-5 text-gray-600">{result.summary}</Text>
            </ScrollView>
          </>
        )}

        {tab === "Highlights" && (
          <ScrollView
            className="flex-1  p-3"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 50 }}
          >
            <Text className="text-3xl font-bold mb-5">Notable Points</Text>
            {result.notablePoints.map((item, index) => (
              <View
                key={index}
                className="mb-4 rounded-2xl bg-white p-4 shadow border-1 border-gray-200"
              >
                <Text className="text-base font-sans-regular leading-6">
                  ⬩➤ {item}
                </Text>
              </View>
            ))}
          </ScrollView>
        )}
        {tab === "Risks" && (
          <ScrollView
            className="flex-1 p-2 "
            contentContainerStyle={{ paddingBottom: 50 }}
            showsVerticalScrollIndicator={false}
          >
            <Text className="mb-3 text-3xl font-bold">Risk Analysis</Text>

            {result.risks.map((risk, index) => (
              <RiskItem key={index} risk={risk} />
            ))}
          </ScrollView>
        )}
        <View className="flex-row items-center mt-2 gap-2">
          <TouchableOpacity
            className=" flex-1 bg-white border-1 border-gray-800  py-3.5 rounded-2xl"
            onPress={() => router.replace("/")}
          >
            <Text className="font-sans-medium text-md text-center uppercase text-gray-800">
              new contract
            </Text>
          </TouchableOpacity>
          <TouchableOpacity className=" flex-1 bg-gray-800   py-3.5 rounded-2xl">
            <Text className="font-sans-medium text-md text-center uppercase text-white">
              Export Pdf
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  } else {
    return (
      <SafeAreaView className="bg-white flex-1 p-4">
        <TouchableOpacity
          onPress={() => router.replace("/")}
          className="flex-row items-center gap-2"
        >
          <Text className="text-2xl font-sans-semibold capitalize  text-gray-900">
            Go Home
          </Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }
};

export default AnalyzeScreen;
