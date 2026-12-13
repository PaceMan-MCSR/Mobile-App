import type { TimeDropdownProps } from "@/components/time-dropdown/types";
import { Text } from "react-native";

// Fallback for platforms without a native menu (web): shows the current value only.
const TimeDropdown = ({ value, formatOption }: TimeDropdownProps) => (
  <Text className="text-xl font-semibold text-black dark:text-[#ECEDEE]">{formatOption(value)}</Text>
);

export default TimeDropdown;
