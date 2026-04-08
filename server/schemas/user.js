const UserModel = require("../models/UserModel");

const typeDefs = `#graphql

  type User {
    _id: ID
    name: String
    username: String
    email: String
    password: String
  }

  type Query {
    users: [User]
  }

  type Mutation {
    register(name: String, username: String, email: String, password: String): User
  }
`;

const resolvers = {
  Query: {
    users: () => {
      return [
        {
          name: "Maulana Akhmad",
          username: "maulanaakhmad",
          email: "maulana@mail.com",
          password: "123456",
        },
      ];
    },
  },
  Mutation: {
    register: async (_, { name, username, email, password }) => {
      const newUser = {
        name,
        username,
        email,
        password,
      };
      // Logic to create a new user
      await UserModel.create(newUser);
      return newUser;
    },
  },
};

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers,
};
