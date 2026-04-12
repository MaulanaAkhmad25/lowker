import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  FlatList,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import PostCard from "../components/PostCard";
import { gql } from "@apollo/client";
import { useQuery } from "@apollo/client/react";

const GET_POSTS = gql`
  query Posts {
    posts {
      _id
      author {
        _id
        name
        username
      }
      content
      imgUrl
      tags
      likeNumbers
      commentNumbers
      createdAt
      updatedAt
    }
  }
`;

export default function Home() {
  const navigation = useNavigation();
  const { loading, error, data } = useQuery(GET_POSTS);
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#f0f0f0" }}
      edges={["top"]}
    >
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
        {loading ? (
          <View style={style.centered}>
            <ActivityIndicator size="large" color="#0a66c2" />
          </View>
        ) : error ? (
          <View style={style.centered}>
            <Text style={{ color: "red" }}>Error: {error.message}</Text>
          </View>
        ) : (
          <FlatList
            data={data?.posts || []}
            keyExtractor={(item) => item._id}
            renderItem={({ item }) => <PostCard post={item} />}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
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
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
