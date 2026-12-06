import { View, Text, StyleSheet } from "react-native";

const Title = () => {
  return (
    <View style={styles.navigation}>
      <Text style={styles.modeltext}>MODELI</Text>
    </View>
  );
};

export default Title;

const styles = StyleSheet.create({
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
