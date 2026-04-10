import apiClient from "@/api/apiClient";
import { saveToken } from "@/hooks/auht";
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

const Login = (props: Props) => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const router = useRouter();

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please fill in all the fields");
      return;
    }
    try {
      const response = await apiClient("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email: username, password }),
      });
      if (response) {
        await saveToken(response.token);

        router.push("/(tabs)");
      }
    } catch (error) {
      alert("error during login: " + (error?.message || "Unknown error"));
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#b6b6b682" }}>
      <ImageBackground
        source={require("@/assets/images/main-background.png")}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <Text style={styles.text}>Welcome to the inventory App</Text>
          <Text style={styles.text2}>
            Here you will find an complete inventory gestion
          </Text>
          <Text style={styles.text}>Please login to continue</Text>
        </View>
        <View style={{ flex: 1, alignItems: "center", marginTop: 50 }}>
          <TextInput
            placeholder="Username"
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
            value={username}
            onChangeText={setUsername}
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
          <View style={styles.button} onTouchEnd={handleLogin}>
            <Text
              style={{ color: "#000000", fontSize: 16, fontWeight: "bold" }}
            >
              Login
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
                Don't have an account yet?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.push("/signup")}>
                <Text
                  style={{
                    color: "#0356d3",
                    fontSize: 20,
                    fontWeight: "bold",
                    textDecorationLine: "underline",
                  }}
                >
                  Sign up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ImageBackground>
    </SafeAreaView>
  );
};

export default Login;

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
    backgroundColor: "#096ab5",
    borderRadius: 5,
    borderColor: "#b11414",
    borderWidth: 2,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});
