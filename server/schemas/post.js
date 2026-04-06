const typeDefs = `#graphql

  type Post {

  }

  type Query {

  }
`;

const resolvers = {
  Query: {},
};

module.exports = {
  postTypeDefs: typeDefs,
  postResolvers: resolvers,
};
