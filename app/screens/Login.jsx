import { Link, useNavigation } from "@react-navigation/native";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Login() {
  const navigation = useNavigation();

  const handleLogin = () => {
    navigation.navigate("Home");
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        // style={styles.container}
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
            <Text style={styles.title}>Sign In</Text>
            <Text style={styles.description}>
              Stay updated with the latest job opportunities!
            </Text>

            <View style={{ marginTop: 30, gap: 15 }}>
              <View style={styles.input}>
                {/* <Text style={styles.label}>Username</Text> */}
                <TextInput placeholder="Username" style={{ fontSize: 14 }} />
              </View>

              <View style={styles.input}>
                {/* <Text style={styles.label}>Password</Text> */}
                <TextInput
                  placeholder="Password"
                  secureTextEntry
                  style={{ fontSize: 14 }}
                />
              </View>
            </View>

            <Pressable style={styles.button} onPress={handleLogin}>
              <Text style={{ color: "white", fontWeight: "bold" }}>
                Sign In
              </Text>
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
});
