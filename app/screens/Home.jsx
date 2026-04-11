import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";

export default function Home() {
  const navigation = useNavigation();
  return (
    <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
      <View style={{ flex: 1 }}>
        <View style={style.searchBarContainer}>
          <Image
            source={{
              uri: "https://cdn.pixabay.com/photo/2014/04/03/10/32/businessman-310819_1280.png",
            }}
            style={style.profilePicture}
          />
          <Pressable
            style={style.inputSearch}
            onPress={() => navigation.navigate("SearchUser")}
          >
            <Ionicons name="search" size={20} color="black" />
            <Text style={{ marginLeft: 8, color: "gray" }}>Search</Text>
          </Pressable>
        </View>
        <View style={style.postContainer}>
          <Text>Posts Area</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const style = StyleSheet.create({
  searchBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 10,
    backgroundColor: "white",
  },
  profilePicture: {
    width: 40,
    height: 40,
    borderWidth: 1,
    borderColor: "gray",
    borderRadius: 20,
    backgroundColor: "white",
  },
  inputSearch: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 10,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: "gray",
  },
  postContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "lightblue",
  },
});

// const posts = [
//   {

//   }
// ]
