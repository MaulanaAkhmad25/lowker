import { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  Pressable,
  TextInput,
  FlatList,
  Dimensions,
  Modal,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { getItem } from "expo-secure-store";
import { gql } from "@apollo/client";
import { useMutation, useQuery } from "@apollo/client/react";

function decodeJwt(token) {
  try {
    const payload = token.split(".")[1];
    const base64 = payload.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(base64));
  } catch {
    return null;
  }
}

const screenWidth = Dimensions.get("window").width;

function getTimeAgo(timestamp) {
  const now = new Date();
  const past = isNaN(Number(timestamp))
    ? new Date(timestamp)
    : new Date(Number(timestamp));
  const diffMs = now - past;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffMonth = Math.floor(diffDay / 30);
  const diffYear = Math.floor(diffMonth / 12);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}min`;
  if (diffHour < 24) return `${diffHour}hrs`;
  if (diffDay < 30) return `${diffDay}d`;
  if (diffMonth < 12) return `${diffMonth}mo`;
  return `${diffYear}yr`;
}

const GET_POST_BY_ID = gql`
  query GetPostById($getPostByIdId: ID!) {
    getPostById(id: $getPostByIdId) {
      _id
      author {
        _id
        name
        username
      }
      content
      imgUrl
      tags
      likes {
        username
        createdAt
        updatedAt
      }
      comments {
        name
        content
        createdAt
        updatedAt
      }
      createdAt
      updatedAt
    }
  }
`;

const LIKE_POST = gql`
  mutation LikePost($postId: ID!) {
    likePost(postId: $postId)
  }
`;

const COMMENT_POST = gql`
  mutation CommentPost($postId: ID!, $content: String) {
    commentPost(postId: $postId, content: $content) {
      name
      content
      createdAt
      updatedAt
    }
  }
`;

function CommentItem({ comment }) {
  return (
    <View style={styles.commentItem}>
      <View style={styles.commentAvatar}>
        <Ionicons name="person" size={16} color="gray" />
      </View>
      <View style={styles.commentBody}>
        <View style={styles.commentBubble}>
          <Text style={styles.commentName}>{comment.name}</Text>
          <Text style={styles.commentContent}>{comment.content}</Text>
        </View>
        <Text style={styles.commentTime}>{getTimeAgo(comment.createdAt)}</Text>
      </View>
    </View>
  );
}

export default function PostDetail() {
  const navigation = useNavigation();
  const route = useRoute();
  const postId = route.params?.post?._id;

  const { loading, error, data } = useQuery(GET_POST_BY_ID, {
    variables: { getPostByIdId: postId },
    skip: !postId,
  });

  const post = data?.getPostById;

  const token = getItem("token");
  const currentUser = token ? decodeJwt(token) : null;
  const currentUsername = currentUser?.username;

  const [likePost, { loading: likeLoading }] = useMutation(LIKE_POST, {
    refetchQueries: ["GetPostById", "Posts"],
  });
  const [commentPost, { loading: commentLoading }] = useMutation(COMMENT_POST, {
    refetchQueries: ["GetPostById", "Posts"],
  });

  const [imageHeight, setImageHeight] = useState(screenWidth);
  const [showLikes, setShowLikes] = useState(false);
  const [commentText, setCommentText] = useState("");

  const hasLiked = !!post?.likes?.some((l) => l.username === currentUsername);

  const handleLike = async () => {
    if (!postId || likeLoading) return;
    try {
      await likePost({ variables: { postId } });
    } catch (err) {
      const message =
        err?.graphQLErrors?.[0]?.message ||
        err?.message ||
        "Failed to like post";
      Alert.alert("Like failed", message);
    }
  };

  const handleComment = async () => {
    if (!postId || commentLoading) return;
    const content = commentText.trim();
    if (!content) return;
    try {
      await commentPost({ variables: { postId, content } });
      setCommentText("");
    } catch (err) {
      const message =
        err?.graphQLErrors?.[0]?.message ||
        err?.message ||
        "Failed to post comment";
      Alert.alert("Comment failed", message);
    }
  };

  useEffect(() => {
    if (post?.imgUrl) {
      Image.getSize(post.imgUrl, (width, height) => {
        const ratio = screenWidth / width;
        setImageHeight(height * ratio);
      });
    }
  }, [post?.imgUrl]);

  if (loading) {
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

  if (!post) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text>Post not found</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "white" }}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        {/* Header */}
        <View style={styles.header}>
          <Pressable onPress={() => navigation.goBack()}>
            <Ionicons name="arrow-back" size={24} color="black" />
          </Pressable>
          <View style={styles.headerAvatar}>
            <Ionicons name="person" size={18} color="gray" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.headerName}>{post.author.name}</Text>
            <Text style={styles.headerUsername}>{post.author.username}</Text>
          </View>
        </View>

        <FlatList
          data={post.comments}
          keyExtractor={(_, index) => index.toString()}
          renderItem={({ item }) => <CommentItem comment={item} />}
          ListHeaderComponent={
            <>
              <Text style={styles.content}>{post.content}</Text>

              {post.tags && post.tags.length > 0 && (
                <Text style={styles.tags}>{post.tags.join(" ")}</Text>
              )}

              {post.imgUrl && (
                <Image
                  source={{ uri: post.imgUrl }}
                  style={{ width: screenWidth, height: imageHeight }}
                  resizeMode="cover"
                />
              )}

              <Text style={styles.time}>{getTimeAgo(post.createdAt)}</Text>

              <View style={styles.statsRow}>
                <Pressable
                  style={styles.likesCount}
                  onPress={() => setShowLikes(true)}
                >
                  <Ionicons name="thumbs-up" size={14} color="#0a66c2" />
                  <Text style={styles.statsText}>{post.likes.length}</Text>
                </Pressable>
                <Text style={styles.statsText}>
                  {post.comments.length} comments
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.actionsRow}>
                <Pressable
                  style={styles.actionButton}
                  onPress={handleLike}
                  disabled={likeLoading}
                >
                  <Ionicons
                    name={hasLiked ? "thumbs-up" : "thumbs-up-outline"}
                    size={20}
                    color={hasLiked ? "#0a66c2" : "#666"}
                  />
                  <Text
                    style={[
                      styles.actionText,
                      hasLiked && { color: "#0a66c2" },
                    ]}
                  >
                    {hasLiked ? "Liked" : "Like"}
                  </Text>
                </Pressable>
                <Pressable style={styles.actionButton}>
                  <Ionicons name="chatbubble-outline" size={20} color="#666" />
                  <Text style={styles.actionText}>Comment</Text>
                </Pressable>
              </View>

              <View style={styles.divider} />

              <Text style={styles.commentsHeader}>Comments</Text>
            </>
          }
        />

        <View style={styles.commentInputRow}>
          <TextInput
            style={styles.commentInput}
            placeholder="Add a comment..."
            placeholderTextColor="gray"
            value={commentText}
            onChangeText={setCommentText}
            editable={!commentLoading}
            onSubmitEditing={handleComment}
            returnKeyType="send"
          />
          <Pressable
            style={styles.sendButton}
            onPress={handleComment}
            disabled={commentLoading || !commentText.trim()}
          >
            {commentLoading ? (
              <ActivityIndicator size="small" color="#0a66c2" />
            ) : (
              <Ionicons
                name="send"
                size={20}
                color={commentText.trim() ? "#0a66c2" : "gray"}
              />
            )}
          </Pressable>
        </View>

        <Modal visible={showLikes} animationType="slide" transparent>
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Likes</Text>
                <Pressable onPress={() => setShowLikes(false)}>
                  <Ionicons name="close" size={24} color="black" />
                </Pressable>
              </View>
              <FlatList
                data={post.likes}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => (
                  <View style={styles.likeItem}>
                    <View style={styles.likeAvatar}>
                      <Ionicons name="person" size={18} color="gray" />
                    </View>
                    <Text style={styles.likeUsername}>{item.username}</Text>
                  </View>
                )}
              />
            </View>
          </View>
        </Modal>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  headerName: {
    fontWeight: "bold",
    fontSize: 14,
  },
  headerUsername: {
    fontSize: 12,
    color: "gray",
  },
  content: {
    fontSize: 16,
    lineHeight: 24,
    padding: 12,
  },
  tags: {
    paddingHorizontal: 12,
    paddingBottom: 8,
    fontSize: 14,
    color: "#0a66c2",
  },
  time: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 12,
    color: "gray",
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  likesCount: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statsText: {
    fontSize: 12,
    color: "gray",
  },
  divider: {
    height: 1,
    backgroundColor: "#e0e0e0",
    marginHorizontal: 12,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingVertical: 8,
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 4,
    paddingHorizontal: 12,
  },
  actionText: {
    fontSize: 12,
    color: "#666",
    fontWeight: "500",
  },
  commentsHeader: {
    fontWeight: "bold",
    fontSize: 14,
    padding: 12,
  },
  commentItem: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 8,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 2,
  },
  commentBody: {
    flex: 1,
  },
  commentBubble: {
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 10,
  },
  commentName: {
    fontWeight: "bold",
    fontSize: 13,
  },
  commentContent: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
  commentTime: {
    fontSize: 11,
    color: "gray",
    marginTop: 4,
    marginLeft: 10,
  },
  commentInputRow: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    gap: 8,
  },
  commentInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
  },
  sendButton: {
    padding: 6,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: "60%",
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  modalTitle: {
    fontWeight: "bold",
    fontSize: 16,
  },
  likeItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  likeAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  likeUsername: {
    fontSize: 14,
    fontWeight: "500",
  },
  centered: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "white",
  },
});
