import type { TimeDropdownProps } from "@/components/time-dropdown/types";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import { Host, Picker, Text } from "@expo/ui/swift-ui";
import { labelsHidden, pickerStyle, tag, tint } from "@expo/ui/swift-ui/modifiers";

const TimeDropdown = ({ value, options, formatOption, onChange }: TimeDropdownProps) => {
  const { tintColor } = useColorsForUI();

  return (
    <Host matchContents>
      <Picker
        selection={value}
        onSelectionChange={onChange}
        modifiers={[pickerStyle("menu"), labelsHidden(), tint(tintColor)]}
      >
        {options.map((option) => (
          <Text key={option} modifiers={[tag(option)]}>
            {formatOption(option)}
          </Text>
        ))}
      </Picker>
    </Host>
  );
};

export default TimeDropdown;
