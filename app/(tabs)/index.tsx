import apiClient from "@/api/apiClient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { LinearGradient } from "expo-linear-gradient";
import { router, useFocusEffect } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const [totalItems, setTotalItems] = React.useState(0); // Replace with actual logic to fetch total items
  const [lowStockItems, setLowStockItems] = React.useState(0); // Replace with actual logic to fetch low stock items

  const fetchInventoryStats = async () => {
    try {
      const response = await apiClient("/items/count", {
        method: "GET",
      });

      if (response) {
        setTotalItems(response.count);
        setLowStockItems(response.lowStockCount);
      }
    } catch (error) {
      alert(
        "An error occurred while fetching inventory stats. Please try again.",
      );
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      fetchInventoryStats();
    }, []),
  );
  return (
    <LinearGradient
      colors={["#4c669f", "#3b5998", "#192f6a"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <View
          style={{
            flexDirection: "row",

            paddingHorizontal: 16,
            paddingVertical: 16,
            gap: 16,
          }}
        >
          <View
            style={{
              backgroundColor: "white",
              boxShadow: "-2px 4px 6px rgba(0, 0, 0, 0.35)",
              padding: 16,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Total items: {totalItems}
            </Text>
          </View>
          <View
            style={{
              backgroundColor: "white",
              boxShadow: "-2px 4px 6px rgba(0, 0, 0, 0.35)",
              padding: 16,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              Low Stock items: {lowStockItems}
            </Text>
          </View>
        </View>

        <View style={{ padding: 16, marginTop: 50 }}>
          <TouchableOpacity
            style={{
              padding: 16,
              borderRadius: 8,
              marginBottom: 16,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              backgroundColor: "#07ff6e",
            }}
            onPress={() => router.push({ pathname: "/scann/addItem" })}
          >
            <MaterialIcons name="photo-camera" size={24} color="black" />
            <Text
              style={{
                color: "#000000",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Add Existing Item
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={{
              backgroundColor: "#2f00ff",
              padding: 16,
              borderRadius: 8,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
            }}
            onPress={() => router.push({ pathname: "/scann/decreaseItem" })}
          >
            <MaterialIcons name="photo-camera" size={24} color="white" />

            <Text
              style={{
                color: "#ffffff",
                fontWeight: "bold",
                textAlign: "center",
              }}
            >
              Consume Existing Item
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
