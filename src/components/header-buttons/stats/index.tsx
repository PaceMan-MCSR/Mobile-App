import {
  categoriesFilters,
  daysFilters,
  HeaderButtonStatsProps,
  sortByFilters,
} from "@/components/header-buttons/stats/options";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import MenuIcon from "@expo/material-symbols/menu.xml";
import { Stack } from "expo-router";

const HeaderButtonStats = ({
  sortBy,
  category,
  days,
  onSortSelect,
  onCategorySelect,
  onDaysSelect,
}: HeaderButtonStatsProps) => {
  const { tintColor } = useColorsForUI();

  return (
    <Stack.Toolbar placement={process.env.EXPO_OS === "ios" ? "left" : "right"} tintColor={tintColor}>
      <Stack.Toolbar.Menu
        icon={process.env.EXPO_OS === "ios" ? "line.3.horizontal" : MenuIcon}
        accessibilityLabel="Filter Stats"
      >
        <Stack.Toolbar.Menu title="Sort By">
          {sortByFilters.map(({ key, label }) => (
            <Stack.Toolbar.MenuAction key={key} isOn={sortBy === key} onPress={() => onSortSelect(key)}>
              {label}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.Menu title="Category">
          {categoriesFilters.map(({ key, label }) => (
            <Stack.Toolbar.MenuAction key={key} isOn={category === key} onPress={() => onCategorySelect(key)}>
              {label}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>
        <Stack.Toolbar.Menu title="Time Period">
          {daysFilters.map(({ key, label }) => (
            <Stack.Toolbar.MenuAction key={key} isOn={days === key} onPress={() => onDaysSelect(key)}>
              {label}
            </Stack.Toolbar.MenuAction>
          ))}
        </Stack.Toolbar.Menu>
      </Stack.Toolbar.Menu>
    </Stack.Toolbar>
  );
};

export default HeaderButtonStats;
