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
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";

export default function AddPost() {
  const navigation = useNavigation();
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [imgUrl, setImgUrl] = useState("");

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
            <Pressable style={styles.postButton}>
              <Text style={styles.postButtonText}>Post</Text>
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
