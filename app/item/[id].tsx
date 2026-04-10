import AppHeader from "@/components/app-header";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Directory, File, Paths } from "expo-file-system";
import { LinearGradient } from "expo-linear-gradient";
import { router, useLocalSearchParams } from "expo-router";
import * as Sharing from "expo-sharing";
import React from "react";
import { Image, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {};

const Id = (props: Props) => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const downloadBarcode = async (id: string) => {
    try {
      const uri = `${process.env.EXPO_PUBLIC_API_URL}/items/barcode/${id}`;

      // 1. Descargar al caché
      const destination = new Directory(Paths.cache);
      const downloadedFile = await File.downloadFileAsync(uri, destination, {
        idempotent: true,
      });

      // 2. Abrir diálogo nativo de compartir (funciona en Expo Go)
      const canShare = await Sharing.isAvailableAsync();
      if (!canShare) {
        alert("Compartir no está disponible en este dispositivo");
        return;
      }
      await Sharing.shareAsync(downloadedFile.uri);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LinearGradient colors={["#f19393", "#ffffff"]} style={{ flex: 1 }}>
        <AppHeader />

        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            paddingHorizontal: 8,
            marginTop: 10,
          }}
        >
          <TouchableOpacity onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={40} color="black" />
          </TouchableOpacity>
          <TouchableOpacity onPress={() => downloadBarcode(id)}>
            <MaterialIcons name="download" size={40} color="black" />
          </TouchableOpacity>
        </View>
        <View
          style={{ flex: 1, alignItems: "center", justifyContent: "center" }}
        >
          <Image
            source={{
              uri: `${process.env.EXPO_PUBLIC_API_URL}/items/barcode/${id}`,
            }}
            style={{
              width: "100%",
              height: "100%",
              transform: [{ rotate: "90deg" }],
            }}
            resizeMode="contain"
          />
        </View>
      </LinearGradient>
    </SafeAreaView>
  );
};

export default Id;
