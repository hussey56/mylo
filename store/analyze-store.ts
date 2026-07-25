// store/useAnalysisStore.ts
import { analyzeContract } from "@/api/analyzeContract";
import { useformatFileSize } from "@/hooks/useHelper";
import * as FileSystem from "expo-file-system/legacy";
import { router } from "expo-router";
import { create } from "zustand";
export type ProgressStep = "uploading" | "analyzing" | "finalizing" | "done";
type Stage = "idle" | ProgressStep | "error";

interface AnalysisResult {
  summary: string;
  risks: {
    severity: "high" | "medium" | "low";
    clause: string;
    explanation: string;
    ref: string;
  }[];
  notablePoints: string[];
}

interface AnalysisState {
  stage: Stage;
  fileName: string | null;
  contractType: string | null;
  fileSize: string | null;
  result: AnalysisResult | null;
  error: string | null;

  setFile: (
    uri: string,
    name: string,
    size: number,
    ctype: string,
  ) => Promise<void>;
  reset: () => void;
}

export const useAnalysisStore = create<AnalysisState>((set) => ({
  stage: "idle",
  fileName: null,
  result: null,
  error: null,
  fileSize: null,
  contractType: null,

  setFile: async (uri, name, size, ctype) => {
    set({
      stage: "analyzing",
      fileName: name,
      fileSize: useformatFileSize(size),
      error: null,
      result: null,
      contractType: ctype,
    });
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      // setTimeout(() => {
      //   set({
      //     stage: "done",
      //   });
      // }, 2000);
      const result = await analyzeContract(base64);

      set({
        stage: "done",

        result,
      });
      router.replace("/analyze");
      // console.log("Analysis result:", result);
    } catch (e) {
      set({ stage: "error", error: "Analysis failed. Please try again." });
      console.error("Error during analysis:", e);
    }
  },

  reset: () =>
    set({ stage: "idle", fileName: null, result: null, error: null }),
}));
