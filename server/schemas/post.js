const PostModel = require("../models/PostModel");
const typeDefs = `#graphql

  type Author {
    _id: ID
    name: String
    username: String
  }

  type PostPreview {
    _id: ID
    author: Author
    content: String
    imgUrl: String
    tags: [String]
    likeNumbers: Int
    commentNumbers: Int
    createdAt: String
    updatedAt: String
  }

  type PostDetail {
    _id: ID
    author: Author
    content: String
    imgUrl: String
    tags: [String]
    likes: [Like]
    comments: [Comment]
    createdAt: String
    updatedAt: String
  }

  type Post {
    _id: ID
    authorId: ID
    author: Author
    content: String
    imgUrl: String
    tags: [String]
    likes: [Like]
    comments: [Comment]
    createdAt: String
    updatedAt: String
  }

  type Comment {
    name: String
    content: String
    createdAt: String
    updatedAt: String
  }

  type Like {
    name: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    posts: [PostPreview]
    getPostById(id: ID!): PostDetail
  }

  type Mutation {
    createPost(content: String, tags: [String], imgUrl: String): Post
    commentPost(postId: ID!, content: String): Comment
    likePost(postId: ID!): String
    unlikePost(postId: ID!): String
  }
`;

const resolvers = {
  Query: {
    posts: async () => {
      return await PostModel.getAllPosts();
    },
    getPostById: async (_, { id }) => {
      return await PostModel.getPostById(id);
    },
  },
  Mutation: {
    createPost: async (_, { content, tags, imgUrl }, { auth }) => {
      const user = await auth();
      if (!content) {
        throw new Error("Content cannot be empty");
      }
      const newPost = {
        content,
        tags,
        imgUrl,
        authorId: user._id,
        comments: [],
        likes: [],
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      return await PostModel.createPost(newPost);
    },
    commentPost: async (_, { postId, content }, { auth }) => {
      const user = await auth();

      const post = await PostModel.getPostById(postId);
      if (!post) {
        throw new Error("Post not found");
      }

      if (!content) {
        throw new Error("Comment content cannot be empty");
      }

      const newComment = {
        name: user.name,
        content,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const result = await PostModel.addNewComment(postId, newComment);
      return result;
    },
    likePost: async (_, { postId }, { auth }) => {
      const user = await auth();
      const post = await PostModel.getPostById(postId);
      if (!post) {
        throw new Error("Post not found");
      }

      const existingLike = await PostModel.findExistingLike(
        postId,
        user.username,
      );

      if (existingLike) {
        throw new Error("You already liked this post");
      }

      const newLike = {
        username: user.username,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      await PostModel.addNewLike(postId, newLike);
      return "Post liked successfully";
    },
    unlikePost: async (_, { postId }, { auth }) => {
      const user = await auth();
      const post = await PostModel.getPostById(postId);
      if (!post) {
        throw new Error("Post not found");
      }

      const existingLike = await PostModel.findExistingLike(
        postId,
        user.username,
      );

      if (!existingLike) {
        throw new Error("You have not liked this post");
      }

      await PostModel.removeLike(postId, user.username);
      return "Post unliked successfully";
    },
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
