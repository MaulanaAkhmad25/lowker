const { ObjectId } = require("mongodb");
const FollowModel = require("../models/FollowModel");
const UserModel = require("../models/UserModel");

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

      if (!followingId) {
        throw new Error("Following ID is required");
      }

      const followingUser = await UserModel.findById(followingId);
      if (!followingUser) {
        throw new Error("User you want to follow does not exist");
      }

      const followerId = new ObjectId(user._id);
      const followingObjId = new ObjectId(followingId);

      if (followerId.equals(followingObjId)) {
        throw new Error("You cannot follow yourself");
      }

      const existingFollow = await FollowModel.findByFollowerAndFollowing(
        followerId,
        followingObjId,
      );

      if (existingFollow) {
        throw new Error("You already follow this user");
      }

      const newFollow = {
        followingId: followingObjId,
        followerId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      return await FollowModel.createFollow(newFollow);
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
