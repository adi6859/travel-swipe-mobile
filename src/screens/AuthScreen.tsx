import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import type { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Auth">;

export default function AuthScreen({ navigation }: Props) {
  const [name, setName] = useState("");

  const start = () => {
    const user = { id: String(Date.now()), name: name || "Traveler" };
    navigation.replace("Swipe", { user });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to TravelSwipe</Text>
      <TextInput
        style={styles.input}
        placeholder="Your name"
        value={name}
        onChangeText={setName}
      />
      <Button title="Continue" onPress={start} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", padding: 16 },
  title: { fontSize: 22, fontWeight: "700", marginBottom: 12 },
  input: { borderWidth: 1, borderColor: "#ddd", padding: 10, marginBottom: 12, borderRadius: 8 }
});
