const typeDefs = `#graphql

  type Follow {
    _id: ID
    followingId: ID
    followerId: ID
    createdAt: date
    updatedAt: date
  }

  type Query {
    follows: [Follow]
  }
`;

const resolvers = {
  Query: {
    follows: () => {
      return [];
    },
  },
};

module.exports = {
  followTypeDefs: typeDefs,
  followResolvers: resolvers,
};
