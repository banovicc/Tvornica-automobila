import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Dimensions,
  Animated,
  FlatList,
  SafeAreaView,
  TextInput,
} from "react-native";
import React, { useState, useRef } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";

const Filter = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  // Postavljanje početnih vrijednosti iz parametara
  const [selectedyear, updateselectedyear] = useState(
    params.yearFrom || "Izaberi"
  );
  const [selectedyear2, updateselectedyear2] = useState(
    params.yearTo || "Izaberi"
  );
  const [fuel, updatefuel] = useState(params.fuel || null);
  const [priceFrom, setPriceFrom] = useState(params.priceFrom || "");
  const [priceTo, setPriceTo] = useState(params.priceTo || "");

  const [yeartracker, updateyeartracker] = useState(0);
  const [darker, updatedarker] = useState("rgba(0,0,0,0)");

  const heightscreen = Dimensions.get("window").height;
  const yearselector = useRef(new Animated.Value(heightscreen)).current;

  const animateyears = (direction, number) => {
    if (direction === "up") {
      updatedarker("rgba(255, 255, 255, 0.2)");
    }
    Animated.spring(yearselector, {
      toValue: direction === "up" ? 150 : heightscreen,
      useNativeDriver: true,
    }).start();
    if (number === 1) {
      updateyeartracker(1);
    } else if (number === 2) {
      updateyeartracker(2);
    }
  };

  function clear() {
    updatedarker("rgba(0,0,0,0)");
    animateyears("down");
  }

  function yearselected(number) {
    clear();
    if (yeartracker === 1) {
      if (number > selectedyear2) {
        updateselectedyear(selectedyear2);
      } else {
        updateselectedyear(number);
      }
    } else if (yeartracker === 2) {
      if (number < selectedyear) {
        updateselectedyear2(selectedyear);
      } else {
        updateselectedyear2(number);
      }
    }
  }

  function multiple() {
    updatedarker("rgba(0,0,0,0)");
    const params = {};
    if (selectedyear !== "Izaberi") {
      params.yearFrom = selectedyear;
    }
    if (selectedyear2 !== "Izaberi") {
      params.yearTo = selectedyear2;
    }
    if (fuel) {
      params.fuel = fuel;
    }
    if (priceFrom) {
      params.priceFrom = priceFrom;
    }
    if (priceTo) {
      params.priceTo = priceTo;
    }
    router.push({
      pathname: "/cars",
      params: params,
    });
  }

  // Funkcija za resetiranje filtera
  function resetFilters() {
    updateselectedyear("Izaberi");
    updateselectedyear2("Izaberi");
    updatefuel(null);
    setPriceFrom("");
    setPriceTo("");
    clear();
  }

  const years = Array.from(
    { length: new Date().getFullYear() - 1990 + 1 },
    (_, i) => 1990 + i
  ).reverse();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        overflow: "hidden",
        backgroundColor: "rgb(34, 34, 34)",
        justifyContent: "flex-start",
      }}
    >
      <Pressable
        onPress={() => clear()}
        style={{
          position: "absolute",
          height: 1000,
          width: 1000,
          backgroundColor: darker,
          zIndex: darker === "rgba(0,0,0,0)" ? 0 : 4,
        }}
      ></Pressable>
      <Animated.View
        style={[
          styles.filterwindow,
          { transform: [{ translateY: yearselector }] },
          { width: Dimensions.get("window").width },
        ]}
      >
        <FlatList
          style={{ marginBottom: 200, marginTop: 10 }}
          data={years}
          keyExtractor={(item) => item.toString()}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => yearselected(item)}
              style={[
                styles.box,
                item === selectedyear
                  ? { backgroundColor: "rgb(207, 207, 207)" }
                  : {},
              ]}
            >
              <Text style={styles.yeartext}>{item}</Text>
            </Pressable>
          )}
        />
      </Animated.View>

      <Text style={styles.header}>GODINA:</Text>
      <View style={styles.yearcontainer}>
        <View style={{ alignItems: "center" }}>
          <Text style={styles.yearc}>Od</Text>
          <Pressable onPress={() => animateyears("up", 1)}>
            <Text style={styles.yearinput}>{selectedyear}</Text>
          </Pressable>
        </View>
        <View style={{ alignItems: "center" }}>
          <Text style={styles.yearc}>Do</Text>
          <Pressable onPress={() => animateyears("up", 2)}>
            <Text style={[styles.yearinput]}>{selectedyear2}</Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.line, { marginTop: 10 }]} />
      <Text style={styles.header}>POGON:</Text>
      <View style={{ marginBottom: 40, marginTop: 40 }}>
        <View style={{ flexDirection: "row", justifyContent: "space-evenly" }}>
          <Pressable style={{ width: 100 }} onPress={() => updatefuel("Dizel")}>
            <Text
              style={[
                styles.fueltext,
                fuel === "Dizel"
                  ? { backgroundColor: "rgb(91, 71, 71)", borderRadius: 10 }
                  : null,
              ]}
            >
              Dizel
            </Text>
          </Pressable>
          <Pressable
            style={{ width: 100 }}
            onPress={() => updatefuel("Benzin")}
          >
            <Text
              style={[
                styles.fueltext,
                fuel === "Benzin"
                  ? { backgroundColor: "rgb(91, 71, 71)", borderRadius: 10 }
                  : null,
              ]}
            >
              Benzin
            </Text>
          </Pressable>
          <Pressable
            style={{ width: 100 }}
            onPress={() => updatefuel("Struja")}
          >
            <Text
              style={[
                styles.fueltext,
                fuel === "Hibrid"
                  ? { backgroundColor: "rgb(91, 71, 71)", borderRadius: 10 }
                  : null,
              ]}
            >
              Struja
            </Text>
          </Pressable>
        </View>
      </View>

      <View style={[styles.line, { marginTop: 15 }]} />

      <View>
        <Text style={styles.header}>CIJENA:</Text>
        <View style={styles.priceContainer}>
          <View style={{ alignItems: "center" }}>
            <Text style={styles.yearc}>Od</Text>
            <TextInput
              style={styles.priceInput}
              placeholder="Min cijena"
              keyboardType="numeric"
              value={priceFrom}
              onChangeText={setPriceFrom}
            />
          </View>
          <View style={{ alignItems: "center" }}>
            <Text style={styles.yearc}>Do</Text>
            <TextInput
              style={styles.priceInput}
              placeholder="Max cijena"
              keyboardType="numeric"
              value={priceTo}
              onChangeText={setPriceTo}
            />
          </View>
        </View>
      </View>

      <View style={[styles.line, { marginTop: 15 }]} />

      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-evenly",
          marginTop: 40,
        }}
      >
        <Pressable onPress={() => multiple()}>
          <Text
            style={{
              color: "white",
              textAlign: "center",
              padding: 15,
              backgroundColor: "rgb(6, 40, 9)",
              borderRadius: 10,
              color: "rgb(220, 220, 220)",
              fontWeight: "bold",
            }}
          >
            Primjeni filtere
          </Text>
        </Pressable>
        <Pressable onPress={() => resetFilters()}>
          <Text
            style={{
              color: "white",
              textAlign: "center",
              padding: 15,
              backgroundColor: "rgb(58, 16, 16)",
              borderRadius: 10,
              color: "rgb(220, 220, 220)",
              fontWeight: "bold",
            }}
          >
            Resetiraj filtere
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
};

export default Filter;

const styles = StyleSheet.create({
  filterwindow: {
    zIndex: 4,
    height: 500,
    backgroundColor: "rgb(10,10,10)",
    borderRadius: 10,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  box: {
    alignItems: "center",
    backgroundColor: "gray",
    margin: "auto",
    paddingLeft: 20,
    paddingRight: 20,
    marginTop: 5,
    borderRadius: 50,
  },
  yeartext: {
    fontSize: 20,
    color: "black",
  },
  header: {
    color: "rgb(240,240,240)",
    fontWeight: "bold",
    fontSize: 20,
    margin: 5,
  },
  yearinput: {
    backgroundColor: "rgb(240,240,240)",
    width: 110,
    height: 40,
    paddingHorizontal: 30,
    paddingVertical: 4,
    borderRadius: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
  yearcontainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 40,
  },
  yearc: {
    color: "rgb(240,240,240)",
    fontSize: 15,
    fontWeight: "bold",
    margin: 5,
  },
  line: {
    height: 3,
    backgroundColor: "white",
    marginVertical: 5,
  },
  fueltext: {
    color: "rgb(240,240,240)",
    fontWeight: "bold",
    fontSize: 20,
    textAlign: "center",
  },
  priceContainer: {
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginBottom: 40,
    marginTop: 20,
  },
  priceInput: {
    backgroundColor: "rgb(240,240,240)",
    width: 110,
    height: 40,
    paddingHorizontal: 10,
    borderRadius: 20,
    fontWeight: "bold",
    textAlign: "center",
  },
});
