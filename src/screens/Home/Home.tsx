import { View, Text } from "react-native";
import { styles } from "./HomeStyles";
import { StatusBar } from "expo-status-bar";
import { BatButton, BatLogo, BatTextInput } from "../../components";

export function Home() {
  return (
    <View style={styles.appContainer}>
      <View style={styles.logoContainer}>
        <BatLogo />
      </View>
      <View style={styles.inputContainer}>
        <BatButton />
      </View>
      <StatusBar style="light" />
    </View>
  );
}
