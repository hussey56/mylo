import HeaderComponent from "@/components/customs/header";
import HomeCard from "@/components/customs/homeCard";
import { BottomSheet, useBottomSheet } from "@/components/ui/bottom-sheet";
import { Button } from "@/components/ui/button";
import { FilePicker, SelectedFile } from "@/components/ui/file-picker";
import { CONTRACT_TYPES, ContractType } from "@/constants";
import { useAnalysisStore } from "@/store/analyze-store";
import { AntDesign, FontAwesome, Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { styled } from "nativewind";
import { useState } from "react";
import {
  Pressable,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
export default function Index() {
  const [selectedType, setSelectedType] = useState<ContractType | null>(
    CONTRACT_TYPES[0].id,
  );
  const [selectedFile, setSelectedFile] = useState<SelectedFile[]>([]);
  const [error, setError] = useState("");
  const { setFile } = useAnalysisStore();
  const { isVisible, open, close } = useBottomSheet();

  return (
    <SafeAreaView className="bg-white flex-1 p-4">
      <HeaderComponent />
      <View className="px-3 mt-3">
        <HomeCard />
      </View>
      <View className="flex-row items-center justify-between  mt-5 mb-4">
        <View className="flex-row  items-center gap-3 ">
          <AntDesign name="aim" size={20} color="grey" />

          <Text className="text-lg font-sans-semibold uppercase tracking-[1px] text-gray-900">
            Choose Contract Type
          </Text>
        </View>
        {selectedType && (
          <Pressable onPress={open} className="p-1 rounded-full bg-gray-200">
            <Ionicons
              name="information-circle-sharp"
              size={22}
              color="#000000c1"
            />
          </Pressable>
        )}
      </View>

      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <View className="flex-row flex-wrap gap-2">
          {CONTRACT_TYPES.map((type) => {
            const isSelected = selectedType === type.id;
            return (
              <TouchableOpacity
                key={type.id}
                activeOpacity={0.7}
                onPress={() => setSelectedType(type.id)}
                className={`${isSelected ? "bg-gray-800 shadow-md" : "bg-white/30 shadow-sm"} rounded-xl p-3 text-center`}
                style={{
                  borderWidth: 1,
                  borderColor: isSelected ? "#6b6a6ac1" : "#29282828",
                  minWidth: "47%",
                  flex: 1,
                }}
              >
                <Text className="text-2xl mb-1 text-center">
                  <FontAwesome
                    name={type.emoji}
                    size={30}
                    color={isSelected ? "#dddbdbc1" : type.color}
                  />
                </Text>

                <Text
                  className={`${isSelected ? "text-white" : "text-black"} text-lg text-center`}
                  style={{
                    fontFamily: isSelected ? "sans-semibold" : "sans-medium",
                  }}
                >
                  {type.label}
                </Text>

                <Text
                  className={` ${isSelected ? "text-white/60" : "text-gray-500"}  text-[10px] mt-0.5 text-center`}
                  style={{ fontFamily: "sans" }}
                >
                  {type.description}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View className="mt-7">
          <Text className="text-base text-center font-sans-regular text-gray-500">
            © Developed by HSK06
          </Text>
        </View>
      </ScrollView>
      <BottomSheet
        isVisible={isVisible}
        onClose={close}
        title="Upload Contract"
        snapPoints={[0.6, 0.8]}
        enableBackdropDismiss={false}
      >
        <View style={{ gap: 12, marginTop: -5 }}>
          <Text style={{ fontSize: 14, color: "#100b0b" }}>
            Please select a {selectedType} contract to upload. Supported formats
            are PDF, DOC, DOCX, and TXT. The maximum file size allowed is 15MB.
          </Text>
          <FilePicker
            onFilesSelected={(files) => {
              setSelectedFile(files);
              setError("");
            }}
            onError={setError}
            fileType="all"
            multiple={false}
            maxFiles={1}
            maxSizeBytes={15 * 1024 * 1024} // 15MB limit
            allowedExtensions={["pdf", "doc", "docx", "txt"]}
            placeholder="Select a document"
            showFileInfo={true}
          />
          {error && (
            <View
              style={{
                padding: 12,
                backgroundColor: "#ffeaea",
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#ffcaca",
              }}
            >
              <Text style={{ color: "#d32f2f", fontSize: 14 }}>{error}</Text>
            </View>
          )}
          {selectedFile.length > 0 && !error && (
            <View
              style={{
                padding: 12,
                backgroundColor: "#e8f5e8",
                borderRadius: 8,
                borderWidth: 1,
                borderColor: "#c8e6c9",
              }}
            >
              <Text
                style={{ color: "#2e7d32", fontSize: 14, fontWeight: "500" }}
              >
                ✓ Files validated successfully
              </Text>
              <Text style={{ color: "#2e7d32", fontSize: 12, marginTop: 4 }}>
                {selectedFile.length} file{selectedFile.length > 1 ? "s" : ""}{" "}
                ready for upload
              </Text>
            </View>
          )}
        </View>
        <View style={{ gap: 20 }}>
          <View
            style={{
              flex: 1,
              width: "100%",
              flexDirection: "row",
              gap: 6,
              marginTop: 12,
              justifyContent: "flex-end",
            }}
          >
            <Button
              variant="default"
              onPress={() => {
                setSelectedType(null);
                setSelectedFile([]);
                close();
              }}
            >
              Cancel
            </Button>
            {selectedFile.length > 0 && !error && (
              <Button
                variant="success"
                onPress={() => {
                  setFile(
                    selectedFile[0].uri,
                    selectedFile[0].name,
                    selectedFile[0].size!,
                    selectedType!,
                  );
                  router.push("/(screens)/loading");
                  // setSelectedType(null);
                  // setSelectedFile([]);
                  close();
                }}
              >
                Continue
              </Button>
            )}
          </View>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
}
