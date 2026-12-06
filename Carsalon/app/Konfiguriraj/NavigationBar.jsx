import { View, Text, StyleSheet, Pressable } from "react-native";
import React from "react";
import { useRouter } from "expo-router";

const NavigationBar = () => {
  const router = useRouter();
  const house = () => {
    router.push("/cars");
  };

  return (
    <View style={styles.bottomnav}>
      <Pressable onPress={house}>
        <Text style={{ color: "white", padding: 10 }}>Rabljena</Text>
      </Pressable>
      <Text
        style={{
          color: "black",
          backgroundColor: "white",
          borderRadius: 5,
          padding: 10,
        }}
      >
        Konfiguriraj
      </Text>
    </View>
  );
};

export default NavigationBar;

const styles = StyleSheet.create({
  bottomnav: {
    backgroundColor: "rgb(32, 32, 49)",
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-evenly",
  },
});
