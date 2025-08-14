import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index() {
  return (
    <View className="flex-1 items-center justify-center">
      <Text className="text-4xl font-bold text-dark-200 text-center p-3">
        Welcome To the Movie App Bro! here it is a test of the dark mode
      </Text>
      <Link href="/onboarding">Onboarding</Link>
      <Link href="/movie/avengers">Aventura</Link>
    </View>
  );
}
