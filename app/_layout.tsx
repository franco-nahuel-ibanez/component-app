import { allRoutes } from "@/constants/Routes";
import { useThemeColor } from "@/hooks/use-theme-color";
import { ThemeChangerProvider } from "@/presentation/context/ThemeChangerContext";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import "react-native-reanimated";
import { SafeAreaProvider } from "react-native-safe-area-context";
import "../global.css";

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const backgroundColor = useThemeColor({}, "background");

  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={{ backgroundColor, flex: 1 }}>
        <ThemeChangerProvider>
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              contentStyle: {
                backgroundColor,
              },
              headerStyle: {
                backgroundColor,
              },
            }}
          >
            <Stack.Screen
              name="index"
              options={{
                title: "Components app",
              }}
            />
            {allRoutes.map((route) => (
              <Stack.Screen
                key={route.name}
                name={route.name}
                options={{
                  title: route.title,
                }}
              />
            ))}
          </Stack>

          <StatusBar />
        </ThemeChangerProvider>
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}
