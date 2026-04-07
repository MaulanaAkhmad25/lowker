const typeDefs = `#graphql

  type Post {
    _id: ID
    content: String
    tags: [String]
    imgUrl: String
    authorId: ID
    comments: [Comment]
    likes: [Like]
    createdAt: date
    updatedAt: date
  }

  type Comment {
    content: String
    username: String
    createdAt: date
    updatedAt: date
  }

  type Like {
    username: String
    createdAt: date
    updatedAt: date
  }

  type Query {
    posts: [Post]
  }
`;

const resolvers = {
  Query: {
    posts: () => {
      return [];
    },
  },
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
