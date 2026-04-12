import { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Pressable,
  Dimensions,
  Alert,
  ActivityIndicator,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useNavigation } from "@react-navigation/native";
import { gql } from "@apollo/client";
import { useMutation } from "@apollo/client/react";

const FOLLOW_USER = gql`
  mutation FollowUser($followingId: ID!) {
    followUser(followingId: $followingId) {
      _id
      followerId
      followingId
    }
  }
`;

const LIKE_POST = gql`
  mutation LikePost($postId: ID!) {
    likePost(postId: $postId)
  }
`;

const screenWidth = Dimensions.get("window").width;

function getTimeAgo(dateString) {
  const now = new Date();
  const past = new Date(dateString);
  const diffMs = now - past;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);
  const diffWeek = Math.floor(diffDay / 7);

  if (diffMin < 1) return "Just now";
  if (diffMin < 60) return `${diffMin}m`;
  if (diffHour < 24) return `${diffHour}h`;
  if (diffDay < 7) return `${diffDay}d`;
  return `${diffWeek}w`;
}

export default function PostCard({
  post,
  isFollowing = false,
  isSelf = false,
  onFollowed,
}) {
  const navigation = useNavigation();
  const [expanded, setExpanded] = useState(false);
  const [imageHeight, setImageHeight] = useState(screenWidth);
  const [following, setFollowing] = useState(isFollowing);
  const [followUser, { loading: followLoading }] = useMutation(FOLLOW_USER);
  const [liked, setLiked] = useState(false);
  const [likePost, { loading: likeLoading }] = useMutation(LIKE_POST, {
    refetchQueries: ["Posts"],
    awaitRefetchQueries: true,
  });

  const handleLike = async () => {
    if (likeLoading) return;
    setLiked((prev) => !prev);
    try {
      await likePost({ variables: { postId: post._id } });
    } catch (error) {
      setLiked((prev) => !prev);
      const message =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Failed to like post";
      Alert.alert("Like failed", message);
    }
  };

  useEffect(() => {
    setFollowing(isFollowing);
  }, [isFollowing]);

  useEffect(() => {
    if (post.imgUrl) {
      Image.getSize(post.imgUrl, (width, height) => {
        const ratio = screenWidth / width;
        setImageHeight(height * ratio);
      });
    }
  }, [post.imgUrl]);

  const handleFollow = async () => {
    if (following || followLoading || isSelf) return;
    try {
      await followUser({ variables: { followingId: post.author._id } });
      setFollowing(true);
      onFollowed?.(post.author._id);
    } catch (error) {
      const message =
        error?.graphQLErrors?.[0]?.message ||
        error?.message ||
        "Failed to follow user";
      Alert.alert("Follow failed", message);
    }
  };
  return (
    <View style={style.card}>
      {/* Header */}
      <View style={style.cardHeader}>
        <View style={style.avatarPlaceholder}>
          <Ionicons name="person" size={24} color="gray" />
        </View>
        <View style={style.headerInfo}>
          <Text style={style.authorName}>{post.author.name}</Text>
          <Text style={style.timeAgo}>
            {post.author.username} · {getTimeAgo(post.createdAt)}
          </Text>
        </View>
        {!isSelf && (
          <Pressable
            style={[style.followButton, following && style.followButtonActive]}
            onPress={handleFollow}
            disabled={following || followLoading}
          >
            {!following && (
              <Ionicons name="add" size={18} color="#0a66c2" />
            )}
            <Text
              style={[style.followText, following && style.followTextActive]}
            >
              {following ? "Following" : "Follow"}
            </Text>
          </Pressable>
        )}
      </View>

      {/* Content */}
      <Pressable onPress={() => navigation.navigate("PostDetail", { post })}>
        <Text style={style.contentText} numberOfLines={expanded ? undefined : 2}>
          {expanded
            ? post.content
            : post.content.length > 70
              ? post.content.slice(0, 70)
              : post.content}
          {!expanded && post.content.length > 70 && (
            <Text style={style.moreText} onPress={() => setExpanded(true)}>
              {" "}
              ...more
            </Text>
          )}
        </Text>
      </Pressable>

      {/* Tags - only show when expanded */}
      {expanded && post.tags && post.tags.length > 0 && (
        <Text style={style.tagsText}>{post.tags.join(" ")}</Text>
      )}

      {/* Post Image */}
      {post.imgUrl && (
        <Pressable onPress={() => navigation.navigate("PostDetail", { post })}>
          <Image
            source={{ uri: post.imgUrl }}
            style={{ width: screenWidth, height: imageHeight }}
            resizeMode="cover"
          />
        </Pressable>
      )}

      {/* Likes & Comments count */}
      <View style={style.statsRow}>
        <View style={style.likesCount}>
          <Ionicons name="thumbs-up" size={14} color="#0a66c2" />
          <Text style={style.statsText}>{post.likeNumbers}</Text>
        </View>
        <Text style={style.statsText}>{post.commentNumbers} comments</Text>
      </View>

      <View style={style.divider} />

      {/* Action Buttons */}
      <View style={style.actionsRow}>
        <Pressable
          style={style.actionButton}
          onPress={handleLike}
          disabled={likeLoading}
        >
          {likeLoading ? (
            <ActivityIndicator size="small" color="#0a66c2" />
          ) : (
            <Ionicons
              name={liked ? "thumbs-up" : "thumbs-up-outline"}
              size={20}
              color={liked ? "#0a66c2" : "#666"}
            />
          )}
          <Text
            style={[style.actionText, liked && { color: "#0a66c2" }]}
          >
            {liked ? "Liked" : "Like"}
          </Text>
        </Pressable>
        <Pressable
          style={style.actionButton}
          onPress={() => navigation.navigate("PostDetail", { post })}
        >
          <Ionicons name="chatbubble-outline" size={20} color="#666" />
          <Text style={style.actionText}>Comment</Text>
        </Pressable>
      </View>
    </View>
  );
}

const style = StyleSheet.create({
  card: {
    backgroundColor: "white",
    marginTop: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
  },
  avatarPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
  },
  headerInfo: {
    flex: 1,
    marginLeft: 10,
  },
  authorName: {
    fontWeight: "bold",
    fontSize: 14,
  },
  timeAgo: {
    fontSize: 12,
    color: "gray",
    marginTop: 2,
  },
  followButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  followButtonActive: {
    opacity: 0.6,
  },
  followText: {
    color: "#0a66c2",
    fontWeight: "bold",
    fontSize: 14,
  },
  followTextActive: {
    color: "gray",
  },
  contentText: {
    paddingHorizontal: 12,
    paddingBottom: 8,
    fontSize: 14,
    lineHeight: 20,
  },
  moreText: {
    color: "gray",
  },
  tagsText: {
    paddingHorizontal: 12,
    paddingBottom: 8,
    fontSize: 13,
    color: "#0a66c2",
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
});
