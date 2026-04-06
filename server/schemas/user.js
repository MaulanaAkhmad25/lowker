const typeDefs = `#graphql

  type User {

  }

  type Query {

  }
`;

const resolvers = {
  Query: {},
};

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers,
};
