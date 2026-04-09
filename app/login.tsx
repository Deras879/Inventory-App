import {
  ImageBackground,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";

type Props = {};

const Login = (props: Props) => {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [showPassword, setShowPassword] = React.useState(false);

  const handleLogin = () => {
    if (!username || !password) {
      alert("Please fill in all the fields");
      return;
    }
    console.log("username", username);
    console.log("password", password);
  };

  return (
    <ImageBackground
      source={require("@/assets/images/main-background.png")}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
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
            style={{
              width: "80%",
              height: 45,
              backgroundColor: "#ffffff",
              borderColor: "#b11414",
              borderWidth: 2,
              borderRadius: 5,
              paddingHorizontal: 10,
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
              secureTextEntry={!showPassword}
              style={{ flex: 1 }}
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
        </View>
      </SafeAreaView>
    </ImageBackground>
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
