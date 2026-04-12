import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  TextInput,
  Pressable,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { getItem } from "expo-secure-store";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";

const SEARCH_USER = gql`
  query SearchUser($name: String) {
    searchUser(name: $name) {
      _id
      name
      username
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

const FOLLOW_USER = gql`
  mutation FollowUser($followingId: ID!) {
    followUser(followingId: $followingId) {
      _id
      followerId
      followingId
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

export default function SearchUser() {
  const navigation = useNavigation();
  const [search, setSearch] = useState("");

  const token = getItem("token");
  const currentUser = token ? decodeJwt(token) : null;
  const currentUserId = currentUser?.id;

  const { data, loading, error } = useQuery(SEARCH_USER, {
    variables: { name: search },
    skip: !search,
    fetchPolicy: "network-only",
  });

  const { data: userData } = useQuery(GET_USER_BY_ID, {
    variables: { id: currentUserId },
    skip: !currentUserId,
  });

  const [followedIds, setFollowedIds] = useState(new Set());
  const [pendingId, setPendingId] = useState(null);
  const [followUser] = useMutation(FOLLOW_USER);

  useEffect(() => {
    const list = userData?.getUserById?.followingUsers;
    if (list) {
      setFollowedIds(new Set(list.map((u) => u._id)));
    }
  }, [userData]);

  const users = (data?.searchUser || []).filter(
    (user) => user._id !== currentUserId,
  );

  const handleFollow = async (followingId) => {
    if (followedIds.has(followingId) || pendingId) return;
    setPendingId(followingId);
    try {
      await followUser({ variables: { followingId } });
      setFollowedIds((prev) => {
        const next = new Set(prev);
        next.add(followingId);
        return next;
      });
    } catch (err) {
      const message =
        err?.graphQLErrors?.[0]?.message ||
        err?.message ||
        "Failed to follow user";
      Alert.alert("Follow failed", message);
    } finally {
      setPendingId(null);
    }
  };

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
              {loading ? (
                <ActivityIndicator
                  size="small"
                  color="#0a66c2"
                  style={{ padding: 10 }}
                />
              ) : error ? (
                <Text style={{ padding: 10, color: "red" }}>
                  Error: {error.message}
                </Text>
              ) : (
                <FlatList
                  data={users}
                  keyExtractor={(item) => item._id}
                  keyboardShouldPersistTaps="handled"
                  renderItem={({ item }) => {
                    const isFollowing = followedIds.has(item._id);
                    const isPending = pendingId === item._id;
                    return (
                      <View style={styles.userRow}>
                        <View style={styles.userAvatar}>
                          <Ionicons name="person" size={24} color="gray" />
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={{ fontSize: 16, fontWeight: "bold" }}>
                            {item.name}
                          </Text>
                          <Text style={{ fontSize: 12, color: "gray" }}>
                            @{item.username}
                          </Text>
                        </View>
                        <Pressable
                          style={[
                            styles.followButton,
                            isFollowing && styles.followButtonActive,
                          ]}
                          onPress={() => handleFollow(item._id)}
                          disabled={isFollowing || isPending}
                        >
                          {isPending ? (
                            <ActivityIndicator size="small" color="#0a66c2" />
                          ) : (
                            <Text
                              style={[
                                styles.followButtonText,
                                isFollowing && styles.followButtonTextActive,
                              ]}
                            >
                              {isFollowing ? "Following" : "Follow"}
                            </Text>
                          )}
                        </Pressable>
                      </View>
                    );
                  }}
                  ListEmptyComponent={
                    <Text style={{ padding: 10, color: "gray" }}>
                      No users found
                    </Text>
                  }
                />
              )}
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
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  followButton: {
    borderWidth: 1,
    borderColor: "#0a66c2",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  followButtonActive: {
    borderColor: "gray",
    backgroundColor: "#f0f0f0",
  },
  followButtonText: {
    color: "#0a66c2",
    fontWeight: "bold",
    fontSize: 14,
  },
  followButtonTextActive: {
    color: "gray",
  },
});
