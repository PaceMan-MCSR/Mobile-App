import type { TimeDropdownProps } from "@/components/time-dropdown/types";
import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import CheckIcon from "@expo/material-symbols/check.xml";
import UnfoldMoreIcon from "@expo/material-symbols/unfold_more.xml";
import { DropdownMenu, DropdownMenuItem, Host, Icon, Row, Text, TextButton } from "@expo/ui/jetpack-compose";
import { useState } from "react";

const TimeDropdown = ({ value, options, formatOption, onChange }: TimeDropdownProps) => {
  const { tintColor } = useColorsForUI();
  const [expanded, setExpanded] = useState(false);

  return (
    <Host matchContents>
      <DropdownMenu expanded={expanded} onDismissRequest={() => setExpanded(false)}>
        <DropdownMenu.Trigger>
          <TextButton onClick={() => setExpanded(true)} colors={{ contentColor: tintColor }}>
            <Row verticalAlignment="center" horizontalArrangement={{ spacedBy: 4 }}>
              <Text color={tintColor} style={{ fontSize: 20, fontWeight: "600" }}>
                {formatOption(value)}
              </Text>
              <Icon source={UnfoldMoreIcon} tint={tintColor} size={16} />
            </Row>
          </TextButton>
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
