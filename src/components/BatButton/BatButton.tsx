import { useState } from "react";
import { Pressable, Text } from "react-native";
import { BatTextInput } from "../BatTextInput/BatTextInput";
import { generatePass } from "../../services/passwordService";
import * as Clipboard from "expo-clipboard";

import { styles } from "./BatButtonStyles";

export function BatButton() {
  const [pass, setPass] = useState("");

  const handleGenerateButton = () => {
    setPass(generatePass());
  };

  const handleCopyButton = async () => {
    await Clipboard.setStringAsync(pass);
  };

  return (
    <>
      <BatTextInput pass={pass} />
      <Pressable style={styles.button} onPress={handleGenerateButton}>
        <Text style={styles.text}>Generate</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={handleCopyButton}>
        <Text style={styles.text}>⚡Copy</Text>
      </Pressable>
    </>
  );
}
