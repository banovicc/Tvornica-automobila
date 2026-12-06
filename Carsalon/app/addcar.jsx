import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Pressable,
  TextInput,
} from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import * as ImagePicker from "expo-image-picker";

import { autos } from "@/data/cars";

const Cars = () => {
  function backtoindex() {
    router.push("/cars");
  }

  const router = useRouter();
  const [fail, updatefail] = useState("rgb(200,200,200)");
  const [suc, updatesuc] = useState("rgb(200,200,200)");

  async function picture() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (status !== "granted") {
      alert("Dopuštenje za pristup galeriji je odbijeno.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (result.canceled) {
      updatefail("rgb(180,0,0)");
      updatesuc("rgb(200,200,200)");
    } else {
      updatesuc("rgb(0,180,0)");
      updatefail("rgb(200,200,200)");
    }
  }

  const [newcar, updatenewcar] = useState({
    id: "",
    title: "",
    description: "",
    year: "",
    price: "",
    mileage: "",
    fuel: "",
    transmission: "",
  });

  function storecar() {
    function storecar() {
      const newId = autos.length + 1;
      autos.push({ ...newcar, id: newId });
      router.push("/cars");
    }
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "rgb(1,1,1)" }}>
      <View style={styles.navigation}>
        <View style={[{ flex: 1, alignItems: "flex-start" }]}>
          <Text style={{ fontWeight: "bold", color: "rgb(32, 32, 49)" }}>
            Dodaj vozilo
          </Text>
        </View>
        <Text style={styles.uppertext}>Carsalon</Text>
        <View style={{ flex: 1, alignItems: "flex-end" }}>
          <Pressable style={styles.back} onPress={backtoindex}>
            <Text style={{ fontWeight: "bold" }}>Natrag</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.main}>
        <View style={styles.row}>
          <Text style={styles.texts}>NAZIV:</Text>
          <TextInput
            style={styles.input}
            value={newcar.title}
            onChangeText={(text) => updatenewcar({ ...newcar, title: text })}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>CIJENA:</Text>
          <TextInput
            style={styles.input}
            value={newcar.price}
            onChangeText={(text) => updatenewcar({ ...newcar, price: text })}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>GODINA:</Text>
          <TextInput
            style={styles.input}
            value={newcar.year}
            onChangeText={(text) => updatenewcar({ ...newcar, year: text })}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>PRIJEĐENI KM:</Text>
          <TextInput
            style={styles.input}
            value={newcar.mileage}
            onChangeText={(text) => updatenewcar({ ...newcar, mileage: text })}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>POGON:</Text>
          <TextInput
            style={styles.input}
            value={newcar.fuel}
            onChangeText={(text) => updatenewcar({ ...newcar, fuel: text })}
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>MJENJAČ:</Text>
          <TextInput
            style={styles.input}
            value={newcar.transmission}
            onChangeText={(text) =>
              updatenewcar({ ...newcar, transmission: text })
            }
          />
        </View>
        <View style={styles.row}>
          <Text style={styles.texts}>OPIS:</Text>
          <TextInput
            style={styles.input}
            value={newcar.description}
            onChangeText={(text) =>
              updatenewcar({ ...newcar, description: text })
            }
          />
        </View>
        <View style={styles.uploadmain}>
          <Text
            style={{
              backgroundColor: fail,
              padding: 5,
              color: "rgb(200,200,200)",
              fontWeight: "bold",
              borderRadius: 6,
            }}
          >
            Neuspješno
          </Text>
          <Pressable style={styles.upload} onPress={picture}>
            <Text style={styles.texts}>Dodaj sliku</Text>
          </Pressable>
          <Text
            style={{
              padding: 5,
              backgroundColor: suc,
              color: "rgb(200,200,200)",
              fontWeight: "bold",
              borderRadius: 6,
            }}
          >
            Uspješno
          </Text>
        </View>
      </View>
      <View>
        <Pressable>
          <Text>Poništi</Text>
        </Pressable>
        <Pressable onPress={storecar}>
          <Text style={{ color: "white" }}>Dodaj</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Cars;

const styles = StyleSheet.create({
  uppertext: {
    textAlign: "center",
    color: "rgb(255,192,0)",
    fontSize: 25,
    padding: 5,
    fontWeight: "bold",
  },
  navigation: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "rgb(32, 32, 49)",
    marginBottom: 5,
    padding: 10,
  },
  back: {
    backgroundColor: "rgba(255 ,192 ,0 , 0.5)",
    color: "rgb(32, 32, 49)",
    padding: 5,
    borderRadius: 5,
  },
  main: {
    backgroundColor: "rgb(1,1,1)",
    backgroundColor: "rgb(200,200,200)",
    margin: 5,
    borderRadius: 5,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
    margin: 5,
    borderRadius: 5,
  },
  input: {
    borderBottomWidth: 2,
    borderBottomColor: "black",
    alignItems: "center",
    width: 100,
  },
  texts: {
    color: "black",
    marginRight: 5,
    fontSize: 15,
    fontWeight: "bold",
  },
  upload: {
    alignItems: "center",
    backgroundColor: "gray",
    margin: "auto",
    padding: 5,
    borderRadius: 5,
    paddingLeft: 8,
  },
  uploadmain: {
    marginBottom: 10,
    marginTop: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    marginLeft: 5,
    marginRight: 5,
  },
});
