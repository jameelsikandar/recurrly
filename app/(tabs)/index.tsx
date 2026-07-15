import "@/global.css";
import { Link } from "expo-router";

import { styled } from "nativewind";
import { Text } from "react-native";
import { SafeAreaView as RNSafeAreaView } from "react-native-safe-area-context";

const SafeAreaView = styled(RNSafeAreaView);

export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-xl font-bold text-white">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/onBoarding"
        className="mt-10   bg-primary text-3xl rounded-2xl text-white p-4"
      >
        Go to onBoarding
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="mt-10   bg-primary text-3xl rounded-2xl text-white p-4"
      >
        Go to Sign in
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="mt-10   bg-primary text-3xl rounded-2xl text-white p-4"
      >
        Go to Sign up
      </Link>

      <Link
        href="/subscriptions/spotify"
        className="mt-10   bg-primary text-3xl rounded-2xl text-white p-4"
      >
        Spotify
      </Link>
    </SafeAreaView>
  );
}
