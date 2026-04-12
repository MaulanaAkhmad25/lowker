import { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  FlatList,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { deleteItemAsync, getItem } from "expo-secure-store";
import { gql } from "@apollo/client";
import { useApolloClient, useQuery } from "@apollo/client/react";
import { AuthContext } from "../contexts/AuthContext";

const GET_USER_BY_ID = gql`
  query GetUserById($id: ID!) {
    getUserById(id: $id) {
      _id
      name
      username
      email
      followingUsers {
        _id
        name
        username
      }
      followerUsers {
        _id
        name
        username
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

function UserItem({ user }) {
  return (
    <View style={styles.userItem}>
      <View style={styles.userItemAvatar}>
        <Ionicons name="person" size={18} color="gray" />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.userItemName}>{user.name}</Text>
        <Text style={styles.userItemUsername}>@{user.username}</Text>
      </View>
    </View>
  );
}

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("following");
  const { setIsSignedIn } = useContext(AuthContext);
  const apolloClient = useApolloClient();

  const token = getItem("token");
  const currentUser = token ? decodeJwt(token) : null;
  const currentUserId = currentUser?.id;

  const handleLogout = async () => {
    try {
      await deleteItemAsync("token");
    } catch {
      // ignore
    }
    await apolloClient.clearStore();
    setIsSignedIn(false);
  };

  const { data, loading, error } = useQuery(GET_USER_BY_ID, {
    variables: { id: currentUserId },
    skip: !currentUserId,
    fetchPolicy: "cache-and-network",
  });

  if (loading && !data) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#0a66c2" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={{ color: "red" }}>Error: {error.message}</Text>
      </SafeAreaView>
    );
  }

  const userData = data?.getUserById;
  if (!userData) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={{ color: "gray" }}>User not found</Text>
      </SafeAreaView>
    );
  }

  const followingUsers = userData.followingUsers || [];
  const followerUsers = userData.followerUsers || [];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <FlatList
        ListHeaderComponent={
          <>
            {/* Cover Image */}
            <Image
              source={{
                uri: "https://plus.unsplash.com/premium_vector-1765835488673-550bba849082?q=80&w=2320&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
              }}
              style={styles.coverImage}
            />

            {/* Profile Avatar */}
            <View style={styles.avatarContainer}>
              <Image
                source={{
                  uri: "https://i.pinimg.com/1200x/ec/df/45/ecdf45f8cd5da25dbc3b492bf5c72a8e.jpg",
                }}
                style={styles.avatar}
              />
            </View>

            {/* User Info */}
            <View style={styles.infoSection}>
              <Text style={styles.name}>{userData.name}</Text>
              <Text style={styles.username}>@{userData.username}</Text>
              <Text style={styles.email}>{userData.email}</Text>
              <Pressable style={styles.logoutButton} onPress={handleLogout}>
                <Ionicons name="log-out-outline" size={18} color="#B00020" />
                <Text style={styles.logoutText}>Logout</Text>
              </Pressable>
            </View>

            {/* Tabs */}
            <View style={styles.tabsRow}>
              <Pressable
                style={[
                  styles.tab,
                  activeTab === "following" && styles.activeTab,
                ]}
                onPress={() => setActiveTab("following")}
              >
                <Text
                  style={[
                    styles.statNumber,
                    activeTab === "following" && styles.activeTabText,
                  ]}
                >
                  {followingUsers.length}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    activeTab === "following" && styles.activeTabText,
                  ]}
                >
                  Following
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.tab,
                  activeTab === "followers" && styles.activeTab,
                ]}
                onPress={() => setActiveTab("followers")}
              >
                <Text
                  style={[
                    styles.statNumber,
                    activeTab === "followers" && styles.activeTabText,
                  ]}
                >
                  {followerUsers.length}
                </Text>
                <Text
                  style={[
                    styles.statLabel,
                    activeTab === "followers" && styles.activeTabText,
                  ]}
                >
                  Followers
                </Text>
              </Pressable>
            </View>

            <View style={styles.divider} />
          </>
        }
        data={activeTab === "following" ? followingUsers : followerUsers}
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => <UserItem user={item} />}
        ListEmptyComponent={
          <Text style={{ padding: 16, color: "gray", textAlign: "center" }}>
            {activeTab === "following"
              ? "Belum mengikuti siapapun"
              : "Belum ada follower"}
          </Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  coverImage: {
    width: "100%",
    height: 150,
  },
  avatarContainer: {
    alignItems: "center",
    marginTop: -50,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "white",
  },
  infoSection: {
    alignItems: "center",
    paddingVertical: 12,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  username: {
    fontSize: 14,
    color: "gray",
    marginTop: 2,
  },
  email: {
    fontSize: 14,
    color: "gray",
    marginTop: 2,
  },
  tabsRow: {
    flexDirection: "row",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: "#0a66c2",
  },
  activeTabText: {
    color: "#0a66c2",
  },
  statNumber: {
    fontSize: 18,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
    color: "gray",
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginHorizontal: 16,
    marginVertical: 8,
  },
  userItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  userItemAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  userItemName: {
    fontSize: 14,
    fontWeight: "bold",
  },
  userItemUsername: {
    fontSize: 12,
    color: "gray",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#B00020",
    borderRadius: 20,
  },
  logoutText: {
    color: "#B00020",
    fontWeight: "bold",
    fontSize: 14,
  },
});
