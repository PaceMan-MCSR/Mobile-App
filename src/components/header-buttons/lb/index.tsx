import { HeaderButtonLBProps, leaderboardFilters } from "@/components/header-buttons/lb/options";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import MenuIcon from "@expo/material-symbols/menu.xml";
import { Stack } from "expo-router";

const HeaderButtonLB = ({ leaderboard, onSelect }: HeaderButtonLBProps) => {
  const { tintColor } = useColorsForUI();

  return (
    <Stack.Toolbar placement={process.env.EXPO_OS === "ios" ? "left" : "right"} tintColor={tintColor}>
      <Stack.Toolbar.Menu
        icon={process.env.EXPO_OS === "ios" ? "line.3.horizontal" : MenuIcon}
        accessibilityLabel="Select Leaderboard"
      >
        {leaderboardFilters.map(({ key, label }) => (
          <Stack.Toolbar.MenuAction key={key} isOn={leaderboard === key} onPress={() => onSelect(key)}>
            {label}
          </Stack.Toolbar.MenuAction>
        ))}
      </Stack.Toolbar.Menu>
    </Stack.Toolbar>
  );
};

export default HeaderButtonLB;
