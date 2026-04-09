import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";
import { IconSymbol } from "./ui/icon-symbol";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router, useRouter } from "expo-router";

type Props = {};

const AppHeader = (props: Props) => {
  const router = useRouter();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory App</Text>
      <Pressable
        onPress={() => {
          router.push("/login");
        }}
      >
        <MaterialIcons name="login" size={50} color="#000000"></MaterialIcons>
      </Pressable>
    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    display: "flex",
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingLeft: 10,
    paddingRight: 10,
  },
  title: {
    fontSize: 30,
    fontWeight: "bold",
  },
});
