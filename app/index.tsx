import AppHeader from "@/components/app-header";
import { Image } from "expo-image";
import React from "react";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
