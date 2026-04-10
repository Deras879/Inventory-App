import apiClient from "@/api/apiClient";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { useRouter } from "expo-router";
import React from "react";
import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = {};

const Signup = (props: Props) => {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const router = useRouter();

  const handleSignup = async () => {
    if (!email || !password) {
      alert("Please fill in all the fields");
      return;
    }
    try {
      const response = await apiClient("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      if (response) {
        console.log("Signup successful:", response);

        alert("Signup successful! Please login to continue.");
        router.push("/login");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("An error occurred during signup. Please try again.");
    }
  };

  return (
    <ImageBackground
      source={require("@/assets/images/main-background.png")}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1, backgroundColor: "#b6b6b682" }}>
        <View style={styles.container}>
          <Text style={styles.text}>Welcome to the inventory App</Text>
          <Text style={styles.text2}>
            Here you will find a complete inventory management system
          </Text>
          <Text style={styles.text}>Please sign up to continue</Text>
        </View>
        <View style={{ flex: 1, alignItems: "center", marginTop: 50 }}>
          <TextInput
            placeholder="Email"
            placeholderTextColor="#9e9e9e"
            style={{
              width: "80%",
              height: 45,
              backgroundColor: "#ffffff",
              borderColor: "#b11414",
              borderWidth: 2,
              borderRadius: 5,
              paddingHorizontal: 10,
              color: "#000000",
            }}
            value={email}
            onChangeText={setEmail}
          />
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              width: "80%", // el ancho va en el View contenedor
              height: 45,
              backgroundColor: "#ffffff",
              borderRadius: 5,
              borderColor: "#b11414",
              borderWidth: 2,
              marginTop: 20,
              paddingHorizontal: 10,
            }}
          >
            <TextInput
              placeholder="Password"
              placeholderTextColor="#9e9e9e"
              secureTextEntry={!showPassword}
              style={{ flex: 1, color: "#000000" }}
              value={password}
              onChangeText={setPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <MaterialIcons
                name={showPassword ? "visibility-off" : "visibility"}
                size={24}
                color="black"
              />
            </Pressable>
          </View>
          <View style={styles.button} onTouchEnd={handleSignup}>
            <Text
              style={{ color: "#000000", fontSize: 16, fontWeight: "bold" }}
            >
              Sign Up
            </Text>
          </View>
          <View
            style={{
              alignItems: "center",
              marginTop: 10,

              padding: 8,
              borderRadius: 5,
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginTop: 30,
              }}
            >
              <Text style={{ color: "#000000", fontSize: 20 }}>
                Already have an account?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/login")}>
                <Text
                  style={{
                    color: "#0356d3",
                    fontSize: 20,
                    fontWeight: "bold",
                    textDecorationLine: "underline",
                  }}
                >
                  Login
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </ImageBackground>
  );
};

export default Signup;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#14215482",
    borderRadius: 40,
    padding: 20,
    margin: 20,
    alignItems: "center",
  },
  text: {
    color: "#ffffff",
    fontSize: 20,
  },
  text2: {
    color: "#ffffff",
    fontSize: 16,
    marginTop: 10,
    marginBottom: 10,
    textAlign: "center",
  },
  button: {
    width: "40%",
    height: 45,
    backgroundColor: "#b5098a",
    borderRadius: 5,
    borderColor: "#b11414",
    borderWidth: 2,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});
