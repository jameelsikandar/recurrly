import "@/global.css";
import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-success">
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

      <Link
        className="mt-10   bg-primary text-3xl rounded-2xl text-white p-4"
        href={{
          pathname: "/subscriptions/[1]",
          params: { id: "claude" },
        }}
      >
        claude
      </Link>
    </View>
  );
}
