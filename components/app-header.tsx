import { deleteToken, useToken } from "@/hooks/auht";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { router } from "expo-router";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {};

const AppHeader = (props: Props) => {
  const token = useToken();

  const handleLogout = async () => {
    await deleteToken();
    router.replace("/");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inventory App</Text>
      <Pressable
        onPress={() => {
          if (token) {
            handleLogout();
          } else {
            router.push("/login");
          }
        }}
      >
        {token ? (
          <MaterialIcons
            name="logout"
            size={50}
            color="#000000"
          ></MaterialIcons>
        ) : (
          <MaterialIcons name="login" size={50} color="#000000"></MaterialIcons>
        )}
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
