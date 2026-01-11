import { styles } from "./BatLogoStyles";
import { View, Text, Image } from "react-native";
import batLogo from "../../../assets/bat-logo.png";

export function BatLogo() {
  return (
    <View style={styles.container}>
      <Text style={styles.tittle}>Bat Pass Generator</Text>
      <Image source={batLogo} style={styles.image} />
    </View>
  );
}
