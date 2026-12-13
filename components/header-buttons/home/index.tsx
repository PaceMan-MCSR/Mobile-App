import { gameVersionFilters, HeaderButtonHomeProps } from "@/components/header-buttons/home/options";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import MenuIcon from "@expo/material-symbols/menu.xml";
import { Stack } from "expo-router";

const HeaderButtonHome = ({ liveOnly, gameVersion, onGameVersionSelect, onLiveOnlyToggle }: HeaderButtonHomeProps) => {
  const { tintColor } = useColorsForUI();

  return (
    <Stack.Toolbar placement={process.env.EXPO_OS === "ios" ? "left" : "right"} tintColor={tintColor}>
      <Stack.Toolbar.Menu
        icon={process.env.EXPO_OS === "ios" ? "line.3.horizontal" : MenuIcon}
        accessibilityLabel="Filters"
      >
        <Stack.Toolbar.Menu title="Select Version">
          {gameVersionFilters.map((filter) => (
            <Stack.Toolbar.MenuAction
              key={filter}
              isOn={gameVersion === filter}
              onPress={() => onGameVersionSelect(filter)}
            >
              {filter}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.MenuAction isOn={liveOnly} onPress={onLiveOnlyToggle}>
          Live Only
        </Stack.Toolbar.MenuAction>
      </Stack.Toolbar.Menu>
    </Stack.Toolbar>
  );
};

export default HeaderButtonHome;
