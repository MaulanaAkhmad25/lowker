import { useCallback, useEffect, useState } from "react";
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
import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { getItem } from "expo-secure-store";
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

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      _id
      followingUsers {
        _id
      }
    }
  }
`;

function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

export default function Home() {
  const navigation = useNavigation();
  const { loading, error, data, refetch } = useQuery(GET_POSTS, {
    fetchPolicy: "cache-and-network",
  });

  const token = getItem("token");
  const currentUser = token ? decodeJwt(token) : null;
  const currentUserId = currentUser?.id;

  const { data: userData, refetch: refetchUser } = useQuery(GET_USER_BY_ID, {
    variables: { id: currentUserId },
    skip: !currentUserId,
  });

  useFocusEffect(
    useCallback(() => {
      refetch();
      if (currentUserId) refetchUser();
    }, [refetch, refetchUser, currentUserId]),
  );

  const [followedIds, setFollowedIds] = useState(new Set());

  useEffect(() => {
    const list = userData?.getUserById?.followingUsers;
    if (list) {
      setFollowedIds(new Set(list.map((u) => u._id)));
    }
  }, [userData]);

  const handleFollowed = (followingId) => {
    setFollowedIds((prev) => {
      const next = new Set(prev);
      next.add(followingId);
      return next;
    });
  };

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
            renderItem={({ item }) => (
              <PostCard
                post={item}
                isFollowing={followedIds.has(item.author._id)}
                isSelf={item.author._id === currentUserId}
                onFollowed={handleFollowed}
              />
            )}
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
