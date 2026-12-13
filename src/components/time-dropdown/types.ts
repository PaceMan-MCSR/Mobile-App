export interface TimeDropdownProps {
  value: number;
  options: number[];
  formatOption: (value: number) => string;
  onChange: (value: number) => void;
}
