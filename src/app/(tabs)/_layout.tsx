import type { ComponentProps } from "react";
import { StyleSheet, View } from "react-native";
import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/colors";

type IconName = ComponentProps<typeof Ionicons>["name"];

type TabIconProps = {
  focused: boolean;
  icon: IconName;
  iconFocused: IconName;
};

// Icon with a short underline when its tab is active, like the design reference.
function TabIcon({ focused, icon, iconFocused }: TabIconProps) {
  return (
    <View style={styles.iconWrap}>
      <Ionicons
        name={focused ? iconFocused : icon}
        size={26}
        color={focused ? COLORS.blue : COLORS.muted}
      />
      <View style={[styles.underline, focused && styles.underlineActive]} />
    </View>
  );
}

// The four main tabs: Home, Tasks, Schedule and Progress.
export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} icon="home-outline" iconFocused="home" />,
        }}
      />
      <Tabs.Screen
        name="tasks"
        options={{
          title: "Tasks",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="checkbox-outline" iconFocused="checkbox" />
          ),
        }}
      />
      <Tabs.Screen
        name="schedule"
        options={{
          title: "Schedule",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="calendar-outline" iconFocused="calendar" />
          ),
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarIcon: ({ focused }) => (
            <TabIcon focused={focused} icon="bar-chart-outline" iconFocused="bar-chart" />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: COLORS.card,
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: COLORS.deepBlue,
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: -4 },
  },
  iconWrap: { alignItems: "center", justifyContent: "center", paddingTop: 6 },
  underline: { marginTop: 4, width: 22, height: 3, borderRadius: 2, backgroundColor: "transparent" },
  underlineActive: { backgroundColor: COLORS.blue },
});
