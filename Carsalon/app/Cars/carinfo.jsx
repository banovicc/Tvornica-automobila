import {
  View,
  Text,
  Image,
  StyleSheet,
  SafeAreaView,
  Pressable,
} from "react-native";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { useRouter } from "expo-router";
import NavigationBar from "./NavigationBar";

import { autos } from "@/data/cars";
import Car_images from "@/data/imagescar";

const carinfo = () => {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  function tocars() {
    router.push("/cars");
  }

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "rgb(50,50,50)",
      }}
    >
      <View style={styles.navigation}>
        <Text style={styles.modeltext}>DETALJI</Text>
      </View>
      <View
        style={{
          flex: 1,
          backgroundColor: "rgb(200,200,200)",
          margin: 10,
          borderRadius: 10,
        }}
      >
        <Image style={styles.mainimage} source={Car_images[id - 1]} />
        <Text style={{ alignSelf: "center", fontWeight: "bold", fontSize: 30 }}>
          {autos[id - 1].title}
        </Text>
        <Text style={styles.title}>
          <Text style={styles.desc}>Godina:</Text>
          <Text> {autos[id - 1].year}</Text>
        </Text>
        <Text style={styles.title}>
          <Text style={styles.desc}>Prijeđeno KM:</Text>
          <Text> {autos[id - 1].mileage}</Text>
        </Text>
        <Text style={styles.title}>
          <Text style={styles.desc}>Pogon:</Text>
          <Text> {autos[id - 1].fuel}</Text>
        </Text>
        <Text style={styles.title}>
          <Text style={styles.desc}>Mjenjač:</Text>
          <Text> {autos[id - 1].transmission}</Text>
        </Text>
        <Text style={styles.title}>
          <Text style={styles.desc}>Opis:</Text>
          <Text> {autos[id - 1].description}</Text>
        </Text>
        <View
          style={{
            backgroundColor: "gray",
            marginHorizontal: "auto",
            marginTop: 20,
            padding: 10,
            borderRadius: 10,
            paddingHorizontal: 50,
          }}
        >
          <Text style={styles.descprice}>
            Cijena:
            <Text
              style={{
                textAlign: "center",
                fontWeight: "bold",
                fontSize: 25,
                color: "rgb(58, 1, 1)",
                marginTop: 0,
              }}
            >
              {autos[id - 1].price}
            </Text>
          </Text>
        </View>
        <Pressable style={styles.backbutton} onPress={() => tocars()}>
          <Text style={{ fontWeight: "bold", fontSize: 17, color: "white" }}>
            Natrag
          </Text>
        </Pressable>
      </View>
      <NavigationBar />
    </SafeAreaView>
  );
};

export default carinfo;

const styles = StyleSheet.create({
  mainimage: {
    marginTop: 20,
    borderRadius: 10,
    width: "80%",
    height: 200,
    alignSelf: "center",
  },
  title: {
    marginLeft: 10,
    fontSize: 18,
    marginTop: 10,
    textAlign: "left",
  },
  desc: {
    fontWeight: "bold",
  },
  descprice: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 30,
  },
  backbutton: {
    backgroundColor: "rgb(63, 48, 1)",
    marginHorizontal: "auto",
    marginTop: 20,
    padding: 10,
    borderRadius: 10,
    width: "50%",
    alignItems: "center",
  },
  navigation: {
    alignItems: "center",
    backgroundColor: "rgb(230, 230, 230)",
    padding: 7,
  },
  modeltext: {
    fontSize: 25,
    color: "rgb(32, 32, 49)",
    fontWeight: "bold",
    fontFamily: "verdana",
  },
});
