import { useColorsForUI } from "@/hooks/use-colors-for-ui";
import { Ionicons } from "@expo/vector-icons";
import { SymbolView } from "expo-symbols";
import { Text, View } from "react-native";

// The original React Native trigger: current value with an up/down chevron.
const TriggerLabel = ({ label }: { label: string }) => {
  const { tintColor } = useColorsForUI();

  return (
    <View className="flex flex-row items-center gap-1">
      <Text className="text-xl font-semibold text-black dark:text-[#ECEDEE]">{label}</Text>
      {process.env.EXPO_OS === "ios" && <SymbolView name="chevron.up.chevron.down" tintColor={tintColor} size={16} />}
      {process.env.EXPO_OS === "android" && <Ionicons name="chevron-expand-outline" color={tintColor} size={16} />}
    </View>
  );
};

export default TriggerLabel;
