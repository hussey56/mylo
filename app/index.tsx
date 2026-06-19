import HeaderComponent from "@/components/customs/header";
import HomeCard from "@/components/customs/homeCard";
import { styled } from "nativewind";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);
export default function Index() {
  return (
    <SafeAreaView className="bg-white flex-1 p-5">
      <HeaderComponent />
      <HomeCard />
    </SafeAreaView>
  );
}
