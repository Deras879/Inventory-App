import { StyleSheet, Text, View } from "react-native";
import React from "react";
import AppHeader from "@/components/app-header";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";

type Props = {};

const Index = (props: Props) => {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#1f1f1f" }}>
      <AppHeader />
      <View
        style={{
          flex: 1,
          alignItems: "center",
          backgroundColor: "#1f1f1f",
        }}
      >
        <Image
          source={require("@/assets/images/main-background.png")}
          style={{ width: "100%", height: "100%" }}
        />
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({});
