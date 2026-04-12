import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { Link, useNavigation } from "@react-navigation/native";
import { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AuthContext } from "../contexts/AuthContext";
import { setItem } from "expo-secure-store";

const LOGIN = gql`
  mutation Login($username: String, $password: String) {
    login(username: $username, password: $password) {
      message
      token
    }
  }
`;

export default function Login() {
  const navigation = useNavigation();
  const [login, { loading }] = useMutation(LOGIN);
  const { setIsSignedIn } = useContext(AuthContext);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async () => {
    setErrorMessage("");

    if (!username || !password) {
      setErrorMessage("Username and password are required");
      return;
    }

    try {
      const { data } = await login({
        variables: { username, password },
      });

      const token = data?.login?.token;
      if (!token) {
        setErrorMessage("Login failed, please try again");
        return;
      }

      console.log("Login success, token:", token);
      setIsSignedIn(true);
      setItem("token", token);
    } catch (error) {
      const message =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Something went wrong";
      setErrorMessage(message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        style={{ flex: 1 }}
      >
        <View style={styles.container}>
          <View
            style={{
              width: "100%",
              paddingHorizontal: 20,
            }}
          >
            <Text style={styles.logo}>Lowker</Text>
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.description}>
              Stay updated with the latest job opportunities!
            </Text>

            <View style={{ marginTop: 30, gap: 15 }}>
              <View style={styles.input}>
                <TextInput
                  placeholder="Username"
                  style={{ fontSize: 14 }}
                  value={username}
                  onChangeText={(text) => setUsername(text.replace(/\s/g, ""))}
                  autoCapitalize="none"
                />
              </View>

              <View style={styles.input}>
                <TextInput
                  placeholder="Password"
                  secureTextEntry
                  style={{ fontSize: 14 }}
                  value={password}
                  onChangeText={(text) => setPassword(text.replace(/\s/g, ""))}
                  autoCapitalize="none"
                />
              </View>
            </View>

            {errorMessage ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <Pressable
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  Sign In
                </Text>
              )}
            </Pressable>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "center",
                marginTop: 20,
              }}
            >
              <Text style={{ fontSize: 14 }}>Don't have an account? </Text>
              <Link screen="Register">
                <Text
                  style={{ fontSize: 14, color: "#0A66C2", fontWeight: "bold" }}
                >
                  Register
                </Text>
              </Link>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0A66C2",
    // backgroundColor: "white",
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 5,
  },
  description: {
    fontSize: 14,
  },
  input: {
    backgroundColor: "white",
    borderWidth: 2,
    borderColor: "#C0C0C0",
    borderRadius: 8,
    paddingLeft: 3,
  },
  label: {
    marginTop: 5,
    marginLeft: 3,
    fontSize: 14,
    // backgroundColor: "red",
  },
  button: {
    backgroundColor: "#0A66C2",
    padding: 10,
    borderRadius: 100,
    alignItems: "center",
    marginTop: 20,
  },
  errorBox: {
    marginTop: 15,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#FDECEA",
    borderWidth: 1,
    borderColor: "#F5B5B0",
  },
  errorText: {
    color: "#B00020",
    fontSize: 13,
    textAlign: "center",
  },
});
