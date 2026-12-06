import {
  View,
  Text,
  SafeAreaView,
  Image,
  StyleSheet,
  Button,
  Pressable,
} from "react-native";
import React, { useState, useEffect } from "react";
import { useLocalSearchParams } from "expo-router";
import axios from "axios";
import { useRouter } from "expo-router";
import Title from "../Title";
import NavigationBar from "../NavigationBar";

const Model = () => {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [model, setModel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [color, setColor] = useState("rgb(200,200,200)");

  useEffect(() => {
    const fetchModel = async () => {
      try {
        const response = await axios.get(
          `http://192.168.56.1:5000/api/model/${id}`,
          {
            headers: {
              "ngrok-skip-browser-warning": "true",
              "User-Agent": "CustomUserAgent",
            },
          },
        );
        setModel(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchModel();
  }, [id]);

  return (
    <SafeAreaView
      style={{
        flex: 1,
        justifyContent: "space-between",
        backgroundColor: "rgb(50,50,50)",
      }}
    >
      <Title />
      {loading ? (
        <Text style={styles.loading}>Učitavanje...</Text>
      ) : error ? (
        <Text style={styles.error}>Greška: {error}</Text>
      ) : (
        <View style={{ backgroundColor: "rgb(50,50,50)", flex: 1 }}>
          <View
            style={{
              backgroundColor: "rgb(255,255,255)",
              margin: 10,
              borderRadius: 10,
            }}
          >
            <Text style={styles.title}>{model.name}</Text>
            <Image
              source={{ uri: model.image }}
              style={{ width: "100%", height: 200, marginVertical: 16 }}
              resizeMode="contain"
            />
            <Text
              style={{ textAlign: "center", margin: 11, fontWeight: "bold" }}
            >
              GORIVO: <Text style={styles.info}>{model.fuelTypes[0]}</Text>
            </Text>
            <Text
              style={{ textAlign: "center", margin: 11, fontWeight: "bold" }}
            >
              MIJENJAČ: <Text style={styles.info}>{model.gearTypes[0]}</Text>
            </Text>
            <Text
              style={{ textAlign: "center", margin: 11, fontWeight: "bold" }}
            >
              POGON: <Text style={styles.info}>{model.wheelDriveTypes[0]}</Text>
            </Text>
            <Text
              style={{ textAlign: "center", margin: 11, fontWeight: "bold" }}
            >
              CIJENA: <Text style={styles.info}>{model.price}</Text>
            </Text>
            <Pressable
              onPress={() => router.push(`/Konfiguriraj/ModelPage`)}
              style={{
                marginVertical: 80,
                alignItems: "center",
                backgroundColor: color,
                marginHorizontal: "auto",
                padding: 10,
                paddingHorizontal: 30,
                borderRadius: 10,
              }}
              onPressIn={() => setColor("rgb(150,150,150)")}
            >
              <Text style={{ fontSize: 18, fontWeight: "bold" }}>Nazad</Text>
            </Pressable>
          </View>
        </View>
      )}
      <NavigationBar />
    </SafeAreaView>
  );
};

export default Model;

const styles = StyleSheet.create({
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 16,
  },
  loading: {
    fontSize: 18,
    textAlign: "center",
    marginVertical: 16,
  },
  error: {
    fontSize: 18,
    color: "red",
    textAlign: "center",
    marginVertical: 16,
  },
  info: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 3,
    fontWeight: "bold",
    backgroundColor: "rgb(197, 197, 197)",
    margin: "auto",
    padding: 8,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
});
