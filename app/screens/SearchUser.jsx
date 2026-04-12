import { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  Pressable,
  Image,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

const dummyUsers = [
  {
    _id: "69d5e025ed3774462762a4fb",
    name: "Aditya Rahman",
    username: "aditya",
    avatar:
      "https://plus.unsplash.com/premium_vector-1727953894835-e3945c47a7c0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    _id: "69d5ef1dd8bfef6832b31b89",
    name: "Rahman Manurung",
    username: "rahman",
    avatar:
      "https://plus.unsplash.com/premium_vector-1727956884969-54163b86407e?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    _id: "69d59a5216e5d14ea1c969d2",
    name: "Budi Santoso",
    username: "budisantoso",
    avatar:
      "https://plus.unsplash.com/premium_vector-1727953894835-e3945c47a7c0?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function SearchUser() {
  const navigation = useNavigation();
  const [search, setSearch] = useState("");

  const filteredUsers = search
    ? dummyUsers.filter(
        (user) =>
          user.name.toLowerCase().includes(search.toLowerCase()) ||
          user.username.toLowerCase().includes(search.toLowerCase())
      )
    : [];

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
              value={search}
              onChangeText={setSearch}
            />
          </View>
          {search.length > 0 && (
            <View style={styles.searchResultContainer}>
              <Text style={{ padding: 10, color: "gray" }}>Search Result</Text>
              <FlatList
                data={filteredUsers}
                keyExtractor={(item) => item._id}
                renderItem={({ item }) => (
                  <View style={styles.userRow}>
                    <Image
                      source={{ uri: item.avatar }}
                      style={styles.userAvatar}
                    />
                    <Text style={{ flex: 1, fontSize: 16, fontWeight: "bold" }}>
                      {item.name}
                    </Text>
                    <Pressable style={styles.followButton}>
                      <Text style={styles.followButtonText}>Follow</Text>
                    </Pressable>
                  </View>
                )}
                ListEmptyComponent={
                  <Text style={{ padding: 10, color: "gray" }}>
                    No users found
                  </Text>
                }
              />
            </View>
          )}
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
    backgroundColor: "white",
    gap: 10,
  },
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
  },
  userAvatar: {
    width: 50,
    height: 50,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "gray",
  },
  followButton: {
    borderWidth: 1,
    borderColor: "#0a66c2",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followButtonText: {
    color: "#0a66c2",
    fontWeight: "bold",
    fontSize: 14,
  },
});
