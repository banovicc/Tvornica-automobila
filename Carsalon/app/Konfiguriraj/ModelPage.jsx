import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  FlatList,
  Pressable,
  Image,
  ImageBackground,
} from "react-native";
import { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import axios from "axios";
import Models from "./Models";
import Title from "./Title";
import NavigationBar from "./NavigationBar";

const Cars = () => {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setselected] = useState(null);

  useEffect(() => {
    const fetchModels = async () => {
      setError(null);

      try {
        const response = await axios.get(
          "http://192.168.56.1:5000/api/models",
          {
            headers: {
              "ngrok-skip-browser-warning": "true",
              "User-Agent": "CustomUserAgent",
            },
          },
        );
        setModels(response.data.models);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModels();
  }, []);

  const router = useRouter();

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor: "rgb(1,1,1)",
        justifyContent: "space-between",
      }}
    >
      <Title />
      {error && (
        <Text style={{ color: "#ff6b6b", textAlign: "center", padding: 10 }}>
          Greška pri dohvaćanju podataka: {error}
        </Text>
      )}
      <View style={{ height: 2 }}></View>

      <FlatList
        data={models}
        keyExtractor={(item) => item.name}
        contentContainerStyle={{ width: "100%" }}
        renderItem={({ item }) => (
          <View>
            <Pressable
              style={styles.container}
              onPress={() =>
                setselected(selected === item.name ? null : item.name)
              }
            >
              <ImageBackground
                source={{ uri: item.background }}
                style={{ width: "100%", height: 200 }}
              >
                <View>
                  <Text style={styles.containertext}>
                    {item.name}{" "}
                    <Text style={{ fontSize: 12 }}>
                      Modeli({item.modelnum})
                    </Text>
                  </Text>
                  <Image
                    source={{ uri: item.image }}
                    style={styles.containerimage}
                  />
                </View>
              </ImageBackground>
            </Pressable>
            {selected === item.name && <Models list={item.podmodeli} />}
          </View>
        )}
        ListEmptyComponent={
          <Text style={{ color: "white", textAlign: "center" }}>
            {loading ? "Učitavanje..." : "Nema dostupnih modela"}
          </Text>
        }
      />

      <NavigationBar />
    </SafeAreaView>
  );
};

export default Cars;

const styles = StyleSheet.create({
  container: {
    flexDirection: "column",
    alignItems: "center",
    overflow: "hidden",
  },
  bottomnav: {
    backgroundColor: "rgb(32, 32, 49)",
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-evenly",
  },
  containertext: {
    textAlign: "center",
    fontSize: 25,
    marginTop: 15,
    fontWeight: "medium",
  },
  containerimage: {
    position: "absolute",
    marginTop: 30,
    width: "100%",
    height: 140,
  },
});
