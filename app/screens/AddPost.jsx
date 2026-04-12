import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  StyleSheet,
  Pressable,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const CREATE_POST = gql`
  mutation CreatePost($content: String, $tags: [String], $imgUrl: String) {
    createPost(content: $content, tags: $tags, imgUrl: $imgUrl) {
      _id
      authorId
      content
      imgUrl
      likes {
        username
      }
      tags
      createdAt
      updatedAt
      comments {
        name
        content
        createdAt
        updatedAt
      }
    }
  }
`;

const GET_POSTS = gql`
  query Posts {
    posts {
      _id
    }
  }
`;

export default function AddPost() {
  const navigation = useNavigation();
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [createPost, { loading }] = useMutation(CREATE_POST, {
    refetchQueries: [{ query: GET_POSTS }],
  });

  const handleTagsChange = (text) => {
    const words = text.split(" ");
    const formatted = words
      .map((word) => {
        if (word === "") return word;
        return word.startsWith("#") ? word : "#" + word;
      })
      .join(" ");
    setTags(formatted);
  };

  const handleSubmit = async () => {
    if (loading) return;
    if (!content.trim()) {
      Alert.alert("Content required", "Post content cannot be empty");
      return;
    }
    const tagsArray = tags
      .split(" ")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);
    try {
      await createPost({
        variables: {
          content: content.trim(),
          tags: tagsArray,
          imgUrl: imgUrl.trim() || null,
        },
      });
      navigation.goBack();
    } catch (error) {
      const message =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Failed to create post";
      Alert.alert("Post failed", message);
    }
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="close" size={28} color="black" />
          </Pressable>
          <View style={styles.headerRight}>
            <Pressable
              style={[styles.postButton, loading && { opacity: 0.6 }]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator size="small" color="white" />
              ) : (
                <Text style={styles.postButtonText}>Post</Text>
              )}
            </Pressable>
          </View>
        </View>

        <ScrollView style={{ flex: 1 }}>
          {/* Content Input */}
          <TextInput
            style={styles.contentInput}
            placeholder="What do you want to talk about?"
            placeholderTextColor="gray"
            multiline
            autoFocus={true}
            value={content}
            onChangeText={setContent}
          />

          {/* Tags Input */}
          <View style={styles.inputRow}>
            <Ionicons name="pricetag-outline" size={20} color="gray" />
            <TextInput
              style={styles.fieldInput}
              placeholder="Add tags (e.g. #React #JavaScript)"
              placeholderTextColor="gray"
              value={tags}
              onChangeText={handleTagsChange}
            />
          </View>

          {/* Image URL Input */}
          <View style={styles.inputRow}>
            <Ionicons name="image-outline" size={20} color="gray" />
            <TextInput
              style={styles.fieldInput}
              placeholder="Image URL"
              placeholderTextColor="gray"
              value={imgUrl}
              onChangeText={setImgUrl}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  postButton: {
    backgroundColor: "#0a66c2",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },
  postButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
  contentInput: {
    padding: 16,
    fontSize: 16,
    lineHeight: 24,
    minHeight: 150,
    textAlignVertical: "top",
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
  },
  fieldInput: {
    flex: 1,
    fontSize: 14,
  },
});
