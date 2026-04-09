const PostModel = require("../models/PostModel");
const typeDefs = `#graphql

  type Post {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comment]
    likes: [Like]
    createdAt: String
    updatedAt: String
  }

  type Comment {
    content: String
    username: String
    createdAt: String
    updatedAt: String
  }

  type Like {
    username: String
    createdAt: String
    updatedAt: String
  }

  type Query {
    posts: [Post]
  }

  type Mutation {
    createPost(content: String, tags: [String], imgUrl: String): Post
  }
`;

const resolvers = {
  Query: {
    posts: () => {
      return [];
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
