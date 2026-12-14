import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import { storage } from "@/lib/utils/mmkv";
import * as Haptics from "expo-haptics";
import { NativeTabs } from "expo-router/native-tabs";
import { useMMKVBoolean } from "react-native-mmkv";

export default function TabsLayout() {
  const [haptics] = useMMKVBoolean("settings-haptics", storage);
  const { tintColor, backgroundColor, tabBarTintColor } = useColorsForUI();

  return (
    <NativeTabs
      labelVisibilityMode="labeled"
      tintColor={tintColor}
      indicatorColor={tabBarTintColor}
      backgroundColor={process.env.EXPO_OS === "android" ? backgroundColor : undefined}
      screenListeners={{
        tabPress: () => {
          if (haptics) Haptics.selectionAsync();
        },
      }}
    >
      {/* HOME SCREEN - PACE */}
      <NativeTabs.Trigger name="(home)">
        <NativeTabs.Trigger.Label>PaceMan.gg</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="stopwatch" md="timer" />
      </NativeTabs.Trigger>
      {/* LEADERBOARD SCREEN */}
      <NativeTabs.Trigger name="lb">
        <NativeTabs.Trigger.Label>Leaderboard</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="medal" md="trophy" />
      </NativeTabs.Trigger>
      {/* STATS SCREEN */}
      <NativeTabs.Trigger name="stats">
        <NativeTabs.Trigger.Label>Stats</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" />
      </NativeTabs.Trigger>
      {/* SETTINGS SCREEN */}
      <NativeTabs.Trigger name="settings">
        <NativeTabs.Trigger.Label>Settings</NativeTabs.Trigger.Label>
        <NativeTabs.Trigger.Icon sf="gear" md="settings" />
      </NativeTabs.Trigger>
    </NativeTabs>
  );
}
