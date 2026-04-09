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
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
