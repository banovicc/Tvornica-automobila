import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Pressable,
  Image,
  TextInput,
  Animated,
  Dimensions,
} from "react-native";
import React, { useState, useRef, useMemo } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { autos } from "@/data/cars";
import Car_images from "@/data/imagescar";
import NavigationBar from "./Cars/NavigationBar";

const Cars = ({ navigation }) => {
  const [filterpress, updatefilterpress] = useState("rgb(10,10,10)");
  const [opacity, setopacity] = useState(null);
  const [searchText, setSearchText] = useState("");
  const router = useRouter();
  const params = useLocalSearchParams();
  const [searchHeight, setSearchHeight] = useState(0);

  const yearFrom = params.yearFrom ? parseInt(params.yearFrom) : null;
  const yearTo = params.yearTo ? parseInt(params.yearTo) : null;
  const fuel = params.fuel || null;
  const priceFrom = params.priceFrom ? parseInt(params.priceFrom) : null;
  const priceTo = params.priceTo ? parseInt(params.priceTo) : null;

  const widthscreen = Dimensions.get("window").width;
  const searchBarTranslateY = useRef(new Animated.Value(0)).current;
  const prevScrollY = useRef(0);

  const filteredCars = useMemo(() => {
    let filtered = autos;

    if (searchText) {
      filtered = filtered.filter((car) =>
        car.title.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    if (yearFrom !== null) {
      filtered = filtered.filter((car) => car.year >= yearFrom);
    }

    if (yearTo !== null) {
      filtered = filtered.filter((car) => car.year <= yearTo);
    }

    if (fuel !== null) {
      filtered = filtered.filter((car) => car.fuel === fuel);
    }

    if (priceFrom !== null) {
      filtered = filtered.filter((car) => car.price >= priceFrom);
    }

    if (priceTo !== null) {
      filtered = filtered.filter((car) => car.price <= priceTo);
    }

    return filtered;
  }, [searchText, params]);

  function tofilter() {
    router.push({
      pathname: "/filter",
      params: {
        yearFrom: yearFrom || "",
        yearTo: yearTo || "",
        fuel: fuel || "",
        priceFrom: priceFrom || "",
        priceTo: priceTo || "",
      },
    });
  }

  function favoritess() {
    router.push("/Konfiguriraj/favorites");
  }

  function toinfo(id) {
    router.push(`/Cars/carinfo?id=${id}`);
  }

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "rgb(50,50,50)", overflow: "hidden" }}
    >
      <View
        style={styles.search}
        onLayout={(event) => setSearchHeight(event.nativeEvent.layout.height)}
      >
        <TextInput
          style={styles.input}
          placeholder="Pretraži vozila"
          onChangeText={(text) => setSearchText(text)}
        />
      </View>

      <FlatList
        data={filteredCars}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingTop: 40 }}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => toinfo(item.id)}
            onPressIn={() => setopacity(item.id)}
            onPressOut={() => setopacity(null)}
            style={[
              styles.container,
              {
                width: widthscreen * 0.45,
                marginLeft: widthscreen * 0.025,
                marginRight: widthscreen * 0.025,
              },
              opacity === item.id ? { opacity: 0.5 } : null,
            ]}
          >
            <Image
              source={Car_images[item.id - 1]}
              style={[styles.image, { width: widthscreen * 0.4 }]}
            />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.price}>{item.price} EUR</Text>
          </Pressable>
        )}
      />
      <NavigationBar />
      <Pressable
        style={[styles.filter, { backgroundColor: filterpress }]}
        onPress={() => tofilter()}
        onPressIn={() => updatefilterpress("rgb(50,50,50)")}
        onPressOut={() => updatefilterpress("rgb(10,10,10)")}
      >
        <Text style={styles.filtertext}>Filtriraj</Text>
      </Pressable>
    </SafeAreaView>
  );
};

export default Cars;

const styles = StyleSheet.create({
  container: {
    alignSelf: "center",
    backgroundColor: "white",
    height: 150,
    marginTop: 10,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  image: {
    width: 90,
    height: 90,
    margin: 5,
  },
  bottomnav: {
    backgroundColor: "rgb(32, 32, 49)",
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-evenly",
  },
  navButton: {
    color: "black",
    backgroundColor: "white",
    borderRadius: 5,
    padding: 10,
  },
  navText: {
    color: "white",
    padding: 10,
  },
  input: {
    flex: 1,
    backgroundColor: "rgb(200,200,200)",
    margin: 15,
    marginBottom: 10,
    fontSize: 15,
    paddingLeft: 3,
  },
  search: {
    flexDirection: "row",
    position: "absolute",
    width: "100%",
    top: 0,
    zIndex: 1,
    backgroundColor: "rgb(30,30,30)",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  filter: {
    position: "absolute",
    width: 100,
    right: 30,
    bottom: 70,
    alignSelf: "center",
    paddingTop: 10,
    paddingBottom: 10,
    borderRadius: 20,
    backgroundColor: "rgb(10,10,10)",
    zIndex: 2,
  },
  filtertext: {
    color: "white",
    textAlign: "center",
  },
  title: {
    fontWeight: "bold",
  },
  price: {
    // Dodajte stilove za cijenu ako je potrebno
  },
});
