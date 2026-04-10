import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React from "react";
import "react-native-reanimated";

import { getToken } from "@/hooks/auht";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const router = useRouter();
  const segments = useSegments();

  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const checkAndRedirect = async () => {
      const currentToken = await getToken();
      const inTabs = segments[0] === "(tabs)";
      const inAuth =
        !segments[0] || segments[0] === "login" || segments[0] === "signup";

      if (!currentToken && inTabs) {
        router.replace("/");
      } else if (currentToken && inAuth) {
        router.replace("/(tabs)");
      }

      if (loading) setLoading(false);
    };

    checkAndRedirect();
  }, [segments]);

  if (loading) return null;

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <Stack>
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: false }} />
        <Stack.Screen name="item/[id]" options={{ headerShown: false }} />
        <Stack.Screen name="scann/addItem" options={{ headerShown: false }} />
        <Stack.Screen
          name="scann/decreaseItem"
          options={{ headerShown: false }}
        />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
