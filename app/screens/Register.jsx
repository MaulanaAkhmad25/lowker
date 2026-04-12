import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";
import { Link, useNavigation } from "@react-navigation/native";
import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  TextInput,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const REGISTER = gql`
  mutation Register(
    $name: String
    $username: String
    $email: String
    $password: String
  ) {
    register(
      name: $name
      username: $username
      email: $email
      password: $password
    ) {
      _id
      email
      name
      username
    }
  }
`;

export default function Register() {
  const navigation = useNavigation();
  const [register, { loading }] = useMutation(REGISTER);

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleRegister = async () => {
    setErrorMessage("");

    if (!name || !username || !email || !password) {
      setErrorMessage("All fields are required");
      return;
    }

    try {
      const { data } = await register({
        variables: { name, username, email, password },
      });

      if (!data?.register?._id) {
        setErrorMessage("Register failed, please try again");
        return;
      }

      console.log("Register success:", data.register);
      navigation.navigate("Login");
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
              // backgroundColor: "lightblue",
              width: "100%",
              paddingHorizontal: 20,
            }}
          >
            <Text style={styles.logo}>Lowker</Text>
            <Text style={styles.title}>Join Lowker</Text>
            <View style={{ flexDirection: "row", gap: 5, marginBottom: 40 }}>
              <Text>or</Text>
              <Link screen="Login">
                <Text
                  style={{ fontSize: 14, color: "#0A66C2", fontWeight: "bold" }}
                >
                  Sign In
                </Text>
              </Link>
            </View>
            <Text style={styles.inputLabel}>
              Name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              placeholder="Enter your name"
              style={styles.input}
              value={name}
              onChangeText={setName}
            />
            <Text style={styles.inputLabel}>
              Username <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              placeholder="Enter your username"
              style={styles.input}
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />
            <Text style={styles.inputLabel}>
              Email <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              placeholder="Enter your email"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />
            <Text style={styles.inputLabel}>
              Password <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              placeholder="Enter your password"
              style={styles.input}
              secureTextEntry
              value={password}
              onChangeText={setPassword}
            />

            {errorMessage ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{errorMessage}</Text>
              </View>
            ) : null}

            <Pressable
              style={[styles.button, loading && { opacity: 0.6 }]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text style={{ color: "white", fontWeight: "bold" }}>
                  Sign Up
                </Text>
              )}
            </Pressable>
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
  inputLabel: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  required: {
    color: "#B00020",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#0A66C2",
    padding: 10,
    borderRadius: 100,
    alignItems: "center",
    marginTop: 20,
  },
  errorBox: {
    marginTop: 5,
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
