import TriggerLabel from "@/components/time-dropdown/trigger-label";
import type { TimeDropdownProps } from "@/components/time-dropdown/types";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import { Host, Menu, Picker, RNHostView, Text } from "@expo/ui/swift-ui";
import { labelsHidden, pickerStyle, tag, tint } from "@expo/ui/swift-ui/modifiers";

const TimeDropdown = ({ value, options, formatOption, onChange }: TimeDropdownProps) => {
  const { tintColor } = useColorsForUI();

  return (
    <Host matchContents>
      <Menu
        label={
          <RNHostView matchContents>
            <TriggerLabel label={formatOption(value)} />
          </RNHostView>
        }
      >
        <Picker
          selection={value}
          onSelectionChange={onChange}
          modifiers={[pickerStyle("inline"), labelsHidden(), tint(tintColor)]}
        >
          {options.map((option) => (
            <Text key={option} modifiers={[tag(option)]}>
              {formatOption(option)}
            </Text>
          ))}
        </Picker>
      </Menu>
    </Host>
  );
};

export default TimeDropdown;
