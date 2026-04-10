import apiClient from "@/api/apiClient";
import { LinearGradient } from "expo-linear-gradient";
import React from "react";
import { Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { checkNewItem } from "../../utils/newItemChecker";

type Props = {};

const newItem = (props: Props) => {
  const [name, setName] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [quantity, setQuantity] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [bigError, setBigError] = React.useState("");
  const [errors, setErrors] = React.useState({
    name: "",
    description: "",
    quantity: "",
    price: "",
  });

  const handleCreateItem = async () => {
    // Handle item creation logic here
    const checkErrors = checkNewItem({
      name,
      description,
      quantity: parseFloat(quantity) || 0,
      price: parseFloat(price) || 0,
    });
    setErrors(checkErrors);

    if (Object.values(checkErrors).some((error) => error !== "")) {
      setBigError("Please fix the errors before creating the item.");
      return;
    }
    setBigError("");
    try {
      const response = await apiClient("/items/new", {
        method: "POST",
        body: JSON.stringify({
          name,
          description,
          quantity: parseFloat(quantity) || 0,
          price: parseFloat(price) || 0,
        }),
      });

      if (response) {
        alert("Item created successfully!");
        setName("");
        setDescription("");
        setQuantity("");
        setPrice("");
      }
    } catch (error) {
      setBigError(
        "An error occurred while creating the item. Please try again.",
      );
    }
  };

  return (
    <LinearGradient
      colors={["#48ce70", "#06924c", "#097238"]}
      style={{ flex: 1 }}
    >
      <SafeAreaView>
        <View style={{ padding: 16, alignItems: "center" }}>
          <Text style={{ fontSize: 25, fontWeight: "bold", color: "white" }}>
            Create a New Item
          </Text>
        </View>
        <View style={{ padding: 16, marginTop: 50 }}>
          <TextInput
            style={{
              height: 50,
              borderColor: "gray",
              borderWidth: 1,
              paddingHorizontal: 8,
              backgroundColor: "white",
              borderRadius: 10,
            }}
            placeholder="Enter item name"
            placeholderTextColor="#9e9e9e"
            value={name}
            onChangeText={setName}
          />
          {errors.name ? (
            <Text style={{ color: "red", marginBottom: 12 }}>
              {errors.name}
            </Text>
          ) : (
            <View style={{ marginBottom: 12 }} />
          )}
          <TextInput
            style={{
              height: 100,
              borderColor: "gray",
              borderWidth: 1,
              paddingHorizontal: 8,
              backgroundColor: "white",
              borderRadius: 10,
              textAlignVertical: "top",
            }}
            placeholder="Enter item description"
            placeholderTextColor="#9e9e9e"
            multiline
            value={description}
            onChangeText={setDescription}
          />
          {errors.description ? (
            <Text style={{ color: "red", marginBottom: 12 }}>
              {errors.description}
            </Text>
          ) : (
            <View style={{ marginBottom: 12 }} />
          )}
          <View
            style={{
              flexDirection: "row",
              gap: 12,
              marginBottom: 4,
            }}
          >
            <View style={{ flex: 1 }}>
              <TextInput
                style={{
                  height: 50,
                  borderColor: "gray",
                  borderWidth: 1,
                  paddingHorizontal: 8,
                  backgroundColor: "white",
                  borderRadius: 10,
                }}
                placeholder="Enter item quantity"
                placeholderTextColor="#9e9e9e"
                keyboardType="numeric"
                value={quantity}
                onChangeText={(text) =>
                  setQuantity(text.replace(/[^0-9]/g, ""))
                }
              />
              {errors.quantity ? (
                <Text style={{ color: "red", marginTop: 4 }}>
                  {errors.quantity}
                </Text>
              ) : null}
            </View>

            <View style={{ flex: 1 }}>
              <TextInput
                style={{
                  height: 50,
                  borderColor: "gray",
                  borderWidth: 1,
                  paddingHorizontal: 8,
                  backgroundColor: "white",
                  borderRadius: 10,
                }}
                placeholder="Enter item price"
                placeholderTextColor="#9e9e9e"
                keyboardType="decimal-pad"
                value={price}
                onChangeText={(text) =>
                  setPrice(
                    text.replace(/[^0-9.]/g, "").replace(/(\..*)\./g, "$1"),
                  )
                }
              />
              {errors.price ? (
                <Text style={{ color: "red", marginTop: 4 }}>
                  {errors.price}
                </Text>
              ) : null}
            </View>
          </View>
          <TouchableOpacity onPress={handleCreateItem}>
            <Text
              style={{
                marginTop: 16,
                backgroundColor: "#2f00ff",
                color: "white",
                padding: 12,
                borderRadius: 8,
                textAlign: "center",
                fontWeight: "bold",
              }}
            >
              Create Item
            </Text>
          </TouchableOpacity>

          {bigError ? (
            <Text style={{ color: "red", marginTop: 12 }}>{bigError}</Text>
          ) : null}
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default newItem;
