import { Link } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register() {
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
            <Text style={styles.inputLabel}>Name</Text>
            <TextInput placeholder="Enter your name" style={styles.input} />
            <Text style={styles.inputLabel}>Username</Text>
            <TextInput placeholder="Enter your username" style={styles.input} />
            <Text style={styles.inputLabel}>Email</Text>
            <TextInput placeholder="Enter your email" style={styles.input} />
            <Text style={styles.inputLabel}>Password</Text>
            <TextInput
              placeholder="Enter your password"
              style={styles.input}
              secureTextEntry
            />
            <Pressable style={styles.button} onPress={() => alert("Halo")}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Sign Up
              </Text>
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
});
