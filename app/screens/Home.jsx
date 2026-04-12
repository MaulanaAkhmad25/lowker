import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  FlatList,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import PostCard from "../components/PostCard";

const posts = [
  {
    _id: "69d7581b033125864bb038a9",
    author: {
      _id: "69d59a5216e5d14ea1c969d2",
      name: "Indivara Group",
      username: "indivaragroup",
    },
    content:
      '"The light shines in the darkness, and the darkness has not overcome it." lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    imgUrl:
      "https://media.licdn.com/dms/image/v2/D5622AQEbmZ_fgTsFCQ/feedshare-shrink_800/B56Z1bNraCJgAc-/0/1775351805796?e=1777507200&v=beta&t=TpZifiIJDHDXhEvkLQkUZm0kQTky37Aicq3NHfbXOi0",
    tags: ["#Easter2026", "#Hope", "#Renewal"],
    likeNumbers: 8,
    commentNumbers: 2,
    createdAt: "2026-04-06T07:41:15.955Z",
    updatedAt: "2026-04-06T07:41:15.955Z",
  },
  {
    _id: "69d708076ceba1413334c29a",
    author: {
      _id: "69d5ef1dd8bfef6832b31b89",
      name: "Google Developers",
      username: "googledevs",
    },
    content:
      "We are excited to announce the latest updates to our AI tools. Building the future, one line of code at a time. lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. amit dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    imgUrl:
      "https://media.licdn.com/dms/image/v2/D5622AQHXWBqHr-j1BQ/feedshare-shrink_1280/B56Z1NM2ZbKsAM-/0/1775116707729?e=1777507200&v=beta&t=8oXM3jYfcQRfiXCiq0W_yflk7QEouKYFVnTb9qfV6Bc",
    tags: ["#AI", "#TechInnovation"],
    likeNumbers: 124,
    commentNumbers: 15,
    createdAt: "2026-04-10T10:30:00.000Z",
    updatedAt: "2026-04-10T10:30:00.000Z",
  },
  {
    _id: "69d7581b033125864bb038b1",
    author: {
      _id: "69d59a5216e5d14ea1c969d5",
      name: "Hacktiv8 Indonesia",
      username: "hacktiv8",
    },
    content:
      "Congratulations to our latest batch of graduates! Your journey in tech has just begun. Keep learning, keep growing.",
    imgUrl: "",
    tags: ["#Graduation", "#Coding"],
    likeNumbers: 56,
    commentNumbers: 8,
    createdAt: "2026-04-05T08:00:00.000Z",
    updatedAt: "2026-04-05T08:00:00.000Z",
  },
  {
    _id: "69d708076ceba1413334c29b",
    author: {
      _id: "69d5ef1dd8bfef6832b31b90",
      name: "Tech in Asia",
      username: "techinasia",
    },
    content:
      "Southeast Asia's startup ecosystem is booming. Here are the top trends shaping the region's tech landscape in 2026.",
    imgUrl: "",
    tags: ["#Startup", "#SEA"],
    likeNumbers: 42,
    commentNumbers: 5,
    createdAt: "2026-04-09T14:00:00.000Z",
    updatedAt: "2026-04-09T14:00:00.000Z",
  },
];

export default function Home() {
  const navigation = useNavigation();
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
        <FlatList
          data={posts}
          keyExtractor={(item) => item._id}
          renderItem={({ item }) => <PostCard post={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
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
});
