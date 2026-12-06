import {
  View,
  Text,
  ImageBackground,
  StyleSheet,
  SafeAreaView,
  Pressable,
  StatusBar,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";

import introo from "@/assets/images/intro.jpg";

const index = () => {
  const router = useRouter();
  const [color, updatecolor] = useState("rgb(200,200,200)");

  function jabuka() {
    router.push("/cars");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "rgb(1,1,1)" }}>
      <StatusBar backgroundColor={"black"} barStyle={"light-content"} />
      <ImageBackground source={introo} style={[styles.intrimage]}>
        <View style={styles.cont}>
          <View>
            <Text style={styles.text}>Your future starts here</Text>
            <Text style={styles.future}>Easiest way to buy your dream car</Text>
          </View>
          <View style={styles.pronadii}>
            <Pressable
              onPress={jabuka}
              onPressIn={() => updatecolor("rgb(150,150,150)")}
              onPressOut={() => updatecolor("rgb(200,200,200)")}
              style={{ width: "80%" }}
            >
              <Text style={[styles.search, { backgroundColor: color }]}>
                Pretrazi vozila
              </Text>
            </Pressable>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default index;

const styles = StyleSheet.create({
  intrimage: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    resizeMode: "cover",
    flex: 1,
  },
  text: {
    color: "rgb(200, 200, 200)",
    fontSize: 50,
    fontWeight: "bold",
    margin: 10,
    marginLeft: 30,
    lineHeight: 50,
    marginBottom: 0,
    marginTop: 20,
  },
  search: {
    color: "black",
    fontSize: 15,
    backgroundColor: "rgb(200, 200, 200)",
    padding: 10,
    borderRadius: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  pronadii: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 60,
  },
  cont: {
    flex: 1,
    width: "100%",
    backgroundColor: "rgba(10,10,10,0.7)",
  },
  future: {
    color: "rgb(200, 200, 200)",
    fontSize: 20,
    paddingLeft: 30,
    marginTop: 10,
    borderRadius: 10,
  },
});
