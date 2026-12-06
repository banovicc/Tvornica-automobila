import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Image,
  Dimensions,
  Pressable,
} from "react-native";
import React from "react";
import { useRouter } from "expo-router";

export default function Models({ list }) {
  const router = useRouter();

  function model(id) {
    router.push(`/Konfiguriraj/Model/Model?id=${id}`);
  }

  const width = Dimensions.get("window");
  return (
    <View style={{ flex: 1, margin: 0 }}>
      <FlatList
        style={styles.FlatList}
        data={list}
        keyExtractor={(item) => item.code}
        renderItem={({ item }) => (
          <View style={styles.Container}>
            <Pressable onPress={() => model(item.code)}>
              <Text style={styles.Text}>{item.name}</Text>
              <Image
                source={{ uri: item.image }}
                style={{
                  width: 250,
                  height: 120,
                  alignSelf: "center",
                }}
              />
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  Text: {
    color: "black",
    textAlign: "center",
    fontWeight: "bold",
    paddingTop: 10,
    fontSize: 18,
  },
  Container: {
    backgroundColor: "rgb(255,255,255)",
    height: 160,
    borderWidth: 2,
    borderColor: "black",
    borderStyle: "solid",
  },
  FlatList: {
    flex: 1,
    margin: 0,
  },
});
