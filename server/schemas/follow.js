const FollowModel = require("../models/FollowModel");

const typeDefs = `#graphql

  type Follow {
    _id: ID
    followingId: ID
    followerId: ID
    createdAt: String
    updatedAt: String
  }

  type Query {
    follows: [Follow]
  }

  type Mutation {
    followUser(followingId: ID!): Follow
  }
`;

const resolvers = {
  Query: {
    follows: () => {
      return [];
    },
  },
  Mutation: {
    followUser: async (_, { followingId }, { auth }) => {
      const user = await auth();

      const newFollow = {
        followingId,
        followerId: user._id,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return await FollowModel.followUser(newFollow);
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
