import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { TaskProvider } from "../context/TaskContext";

// Root layout: wraps the whole app in the shared task state and sets up the screens.
export default function RootLayout() {
  return (
    <TaskProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="add-task" options={{ presentation: "modal" }} />
      </Stack>
    </TaskProvider>
  );
}
