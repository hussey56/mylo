import { useAnalysisStore } from "@/store/analyze-store";
import { Ionicons } from "@expo/vector-icons";
import { styled } from "nativewind";
import React, { useEffect, useRef } from "react";
import { ActivityIndicator, Animated, Easing, Text, View } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";
const SafeAreaView = styled(RNSafeAreaView);
type StepStatus = "pending" | "active" | "done";

interface ProcessingStep {
  key: "uploading" | "analyzing" | "finalizing" | "done";
  label: string;
}

const STEPS: ProcessingStep[] = [
  { key: "uploading", label: "Uploading PDF" },
  { key: "analyzing", label: "Analyzing with AI" },
  { key: "finalizing", label: "Summarizing results" },
  { key: "done", label: "Processing complete" },
];
interface PdfProcessingScreenProps {
  onComplete?: () => void;
}

export default function PdfProcessingScreen({
  onComplete,
}: PdfProcessingScreenProps) {
  const { fileName, fileSize, stage, error } = useAnalysisStore();
  const stepIndex = STEPS.findIndex((s) => s.key === stage);
  const isDone = stage === "done";
  const isError = stage === "error";

  useEffect(() => {
    if (stage === "done") onComplete?.();
  }, [stage, onComplete]);

  const getStatus = (index: number): StepStatus => {
    if (isDone) return "done"; // all steps complete once analysis is fully done
    if (isError) return index < stepIndex ? "done" : "pending";
    if (index < stepIndex) return "done";
    if (index === stepIndex) return "active";
    return "pending";
  };
  return (
    <SafeAreaView className="bg-[#171515] flex-1 p-4">
      <View className="flex-row items-center justify-center px-3 py-4 mt-4">
        <Text className="text-2xl font-sans-extrabold uppercase text-white">
          Mylo
        </Text>
      </View>
      <View className="flex-1 items-center justify-center px-6">
        <View className="items-center mb-10">
          <View className="w-18 h-18 rounded-full bg-white border border-gray-800 items-center justify-center mb-3">
            <Ionicons name="document-text-outline" size={30} color="black" />
          </View>
          <Text className="text-white text-base font-sans-medium">
            {fileName}
          </Text>
          <Text className="text-gray-500 text-sm mt-1 font-sans-light">
            {fileSize} ·{" "}
            {isError ? "failed" : isDone ? "ready" : "analyzing document"}
          </Text>
        </View>

        <View className="w-full max-w-xs">
          {STEPS.map((step, index) => (
            <StepRow
              key={step.key}
              label={step.label}
              status={getStatus(index)}
            />
          ))}
        </View>

        {isError ? (
          <Text className="text-red-500 text-sm mt-8 font-sans-medium">
            {error}
          </Text>
        ) : (
          <Text className="text-gray-500 text-sm mt-8 font-sans-medium">
            {isDone ? "All done" : "This usually takes under a minute"}
          </Text>
        )}
      </View>
    </SafeAreaView>
  );
}

function StepRow({ label, status }: { label: string; status: StepStatus }) {
  const scale = useRef(new Animated.Value(0.6)).current;
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    if (status === "done") {
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
          friction: 5,
        }),
        Animated.timing(opacity, {
          toValue: 1,
          duration: 200,
          useNativeDriver: true,
        }),
      ]).start();
    } else if (status === "active") {
      Animated.timing(opacity, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }).start();
    }
  }, [status]);

  const circleClasses =
    status === "done"
      ? "w-[22px] h-[22px] rounded-full bg-gray-100 items-center justify-center"
      : status === "active"
        ? "w-[22px] h-[22px] rounded-full border-[1.5px] border-white items-center justify-center"
        : "w-[22px] h-[22px] rounded-full border-[1.5px] border-gray-700 items-center justify-center";

  const labelClasses =
    status === "pending"
      ? "text-gray-600 text-sm"
      : status === "active"
        ? "text-white text-sm font-sans-medium"
        : "text-gray-400 text-sm font-sans-regular line-through";

  return (
    <View className="flex-row items-center gap-3 mb-4">
      <Animated.View
        style={{
          transform: [{ scale: status === "done" ? scale : 1 }],
          opacity,
        }}
        className={circleClasses}
      >
        {status === "done" && (
          <Ionicons name="checkmark" size={13} color="#000000" />
        )}
        {status === "active" && (
          <ActivityIndicator size="small" color="white" />
        )}
      </Animated.View>
      <Text className={labelClasses}>{label}</Text>
    </View>
  );
}
