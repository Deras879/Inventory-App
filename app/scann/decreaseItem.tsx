import apiClient from "@/api/apiClient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Camera, CameraView } from "expo-camera";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Text, ToastAndroid, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function DecreaseItem() {
  const [permission, setPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);

  const requestPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setPermission(status === "granted");
  };

  useEffect(() => {
    requestPermission();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    try {
      const response = await apiClient(`/items/decrease-stock/`, {
        method: "POST",
        body: JSON.stringify({ barcode: data }), // Adjust quantity as needed
      });
      if (response) {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);

        ToastAndroid.show("Stock updated successfully!", ToastAndroid.SHORT);
        setTimeout(() => {
          router.back();
        }, 2000); // Adjust the delay as needed
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);

      alert(
        "An error occurred while processing the scanned data. Please try again.",
      );
    }
    // Here you can add logic to handle the scanned data, e.g., fetch item details from an API
  };

  //   if (!permission) return <Text>Loading...</Text>;
  //   if (!permission.granted) return <Text>No access to camera</Text>;

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {!permission ? (
        <Text>Requesting camera permission...</Text>
      ) : !permission ? (
        <Text>No access to camera</Text>
      ) : scanned ? (
        <LinearGradient
          colors={["#4c669f", "#3b5998", "#192f6a"]}
          style={{ flex: 1, alignItems: "center" }}
        >
          <View
            style={{
              width: "100%",
              padding: 16,
              flexDirection: "row",
              gap: 16,
            }}
          >
            <TouchableOpacity
              style={{ flexDirection: "row", alignItems: "center", gap: 8 }}
              onPress={() => router.back()}
            >
              <MaterialIcons name="arrow-back" size={32} color="#fff" />
            </TouchableOpacity>
          </View>
          <View
            style={{
              alignItems: "center",
              gap: 16,
              justifyContent: "center",
              flex: 1,
            }}
          >
            <MaterialIcons name="check-circle" size={64} color="#fff" />
            <Text style={{ color: "#fff", fontSize: 18, fontWeight: "bold" }}>
              Item scanned successfully!
            </Text>
          </View>
        </LinearGradient>
      ) : (
        <View style={{ flex: 1 }}>
          <Text
            style={{
              textAlign: "center",
              margin: 16,
              fontSize: 18,
              color: "#ffffff",
            }}
          >
            Scan a barcode
          </Text>
          <CameraView
            style={{ flex: 1 }}
            onBarcodeScanned={handleBarCodeScanned}
          />
        </View>
      )}
    </SafeAreaView>
  );
}
