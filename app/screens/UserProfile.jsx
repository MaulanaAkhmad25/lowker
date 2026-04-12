import { useState } from "react";
import { View, Text, Image, StyleSheet, FlatList, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";

const userData = {
  _id: "69d6f2f516b4e360e73d9226",
  name: "Maulana Akhmad",
  username: "maulanaakhmad",
  email: "maulana@mail.com",
  followingUsers: [
    {
      _id: "69d59a5216e5d14ea1c969d2",
      name: "Budi Santoso",
      username: "budisantoso",
    },
    {
      _id: "69d5e025ed3774462762a4fb",
      name: "Aditya Rahman",
      username: "aditya",
    },
    {
      _id: "69d5ef1dd8bfef6832b31b89",
      name: "Rahman Manurung",
      username: "rahman",
    },
  ],
  followerUsers: [
    {
      _id: "69d5ef1dd8bfef6832b31b89",
      name: "Rahman Manurung",
      username: "rahman",
    },
  ],
};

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
            </View>

            {/* Stats */}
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
                  {userData.followingUsers.length}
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
                  {userData.followerUsers.length}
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

            {/* User List */}
            {(activeTab === "following"
              ? userData.followingUsers
              : userData.followerUsers
            ).map((user) => (
              <UserItem key={user._id} user={user} />
            ))}
          </>
        }
        data={[]}
        renderItem={null}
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
});
