import TriggerLabel from "@/components/time-dropdown/trigger-label";
import type { TimeDropdownProps } from "@/components/time-dropdown/types";
import CheckIcon from "@expo/material-symbols/check.xml";
import { DropdownMenu, DropdownMenuItem, Host, Icon, RNHostView, Text } from "@expo/ui/jetpack-compose";
import { useState } from "react";
import { Pressable } from "react-native";

const TimeDropdown = ({ value, options, formatOption, onChange }: TimeDropdownProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <Host matchContents>
      <DropdownMenu expanded={expanded} onDismissRequest={() => setExpanded(false)}>
        <DropdownMenu.Trigger>
          <RNHostView matchContents>
            <Pressable onPress={() => setExpanded(true)}>
              <TriggerLabel label={formatOption(value)} />
            </Pressable>
          </RNHostView>
        </DropdownMenu.Trigger>
        <DropdownMenu.Items>
          {options.map((option) => (
            <DropdownMenuItem
              key={option}
              onClick={() => {
                onChange(option);
                setExpanded(false);
              }}
            >
              <DropdownMenuItem.Text>
                <Text>{formatOption(option)}</Text>
              </DropdownMenuItem.Text>
              {option === value && (
                <DropdownMenuItem.TrailingIcon>
                  <Icon source={CheckIcon} size={24} />
                </DropdownMenuItem.TrailingIcon>
              )}
            </DropdownMenuItem>
          ))}
        </DropdownMenu.Items>
      </DropdownMenu>
    </Host>
  );
};

export default TimeDropdown;
