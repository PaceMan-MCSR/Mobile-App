import TriggerLabel from "@/components/time-dropdown/trigger-label";
import type { TimeDropdownProps } from "@/components/time-dropdown/types";

// Fallback for platforms without a native menu (web): shows the current value only.
const TimeDropdown = ({ value, formatOption }: TimeDropdownProps) => <TriggerLabel label={formatOption(value)} />;

export default TimeDropdown;
