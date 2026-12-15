import { Stack } from "expo-router";

import { colors } from "@/config/theme";
import { ReminderSync } from "@/features/reminders/components/reminder-sync";

// Screens opened on top of the tabs get a header with a back button.
export default function AppLayout() {
  return (
    <>
      <ReminderSync />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: colors.card },
          headerTintColor: colors.primary,
          headerTitleStyle: { color: colors.foreground },
          headerBackButtonDisplayMode: "minimal",
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="courses/new" options={{ title: "Add course" }} />
        <Stack.Screen name="courses/[courseId]" options={{ title: "Course" }} />
        <Stack.Screen name="books/new" options={{ title: "Add book" }} />
        <Stack.Screen name="books/[bookId]" options={{ title: "Book" }} />
        <Stack.Screen name="books/read/[bookId]" options={{ title: "Reader" }} />
        <Stack.Screen name="plans/new" options={{ title: "New plan" }} />
        <Stack.Screen name="plans/[planId]" options={{ title: "Plan" }} />
        <Stack.Screen name="stats" options={{ title: "Stats" }} />
        <Stack.Screen name="awards" options={{ title: "Awards" }} />
        <Stack.Screen name="notifications" options={{ title: "Notifications" }} />
        <Stack.Screen name="settings" options={{ title: "Settings" }} />
        <Stack.Screen name="reminders" options={{ title: "Upcoming reminders" }} />
        <Stack.Screen name="reminders-debug" options={{ title: "Reminder debug" }} />
      </Stack>
    </>
  );
}
