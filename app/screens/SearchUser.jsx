import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  Pressable,
  Image,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function SearchUser() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <View style={{ flex: 1 }}>
          <View style={styles.searchArea}>
            <Pressable onPress={() => navigation.goBack()}>
              <Ionicons name="arrow-back" size={24} color="black" />
            </Pressable>
            <TextInput
              placeholder="Search..."
              style={styles.searchBarInput}
              autoFocus={true}
            />
          </View>
          <View style={styles.searchResultContainer}>
            <Text style={{ padding: 10, color: "gray" }}>Search Result</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                padding: 10,
              }}
            >
              <Image
                source={{
                  uri: "https://plus.unsplash.com/premium_vector-1727953894835-e3945c47a7c0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                }}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 100,
                  borderWidth: 1,
                  borderColor: "gray",
                }}
              />
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Nama User
              </Text>
            </View>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 10,
                padding: 10,
              }}
            >
              <Image
                source={{
                  uri: "https://plus.unsplash.com/premium_vector-1727956884969-54163b86407e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
                }}
                style={{
                  width: 50,
                  height: 50,
                  borderRadius: 100,
                  borderWidth: 1,
                  borderColor: "gray",
                }}
              />
              <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                Nama User
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  searchArea: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "white",
  },
  searchBarInput: {
    flex: 1,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 100,
    paddingHorizontal: 15,
    paddingVertical: 8,
  },
  searchResultContainer: {
    // flex: 1,
    backgroundColor: "white",
    gap: 10,
  },
});
