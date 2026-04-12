const { compare } = require("../helpers/bcrypt");
const UserModel = require("../models/UserModel");
const { signToken } = require("../helpers/jwt");

const typeDefs = `#graphql

  type User {
    _id: ID
    name: String
    username: String
    email: String
    followings: [Follow]
    followers: [Follow]
    followingUsers: [UserPreview]
    followerUsers: [UserPreview]
  }

  type UserPreview {
    _id: ID
    name: String
    username: String
  }

  type LoginResponse {
    token: String
    message: String
  }

  type Query {
    searchUser(name: String): [User]
    getUserById(id: ID!): User
  }

  type Mutation {
    register(name: String, username: String, email: String, password: String): User
    login(username: String, password: String): LoginResponse
  }
`;

const resolvers = {
  Query: {
    searchUser: async (_, { name }, { auth }) => {
      await auth();
      return await UserModel.findUser(name);
    },
    getUserById: async (_, { id }, { auth }) => {
      await auth();
      return await UserModel.getUserById(id);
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
    login: async (_, { username, password }) => {
      if (!username || !password) {
        throw new Error("Username and password are required");
      }

      const user = await UserModel.findByUsername(username);
      if (!user) {
        throw new Error("Invalid username or password");
      }

      const isPasswordValid = compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error("Invalid username or password");
      }

      const token = signToken({
        id: user._id,
        username: user.username,
        name: user.name,
      });

      return {
        token,
        message: "Login successful",
      };
    },
  },
};

module.exports = {
  userTypeDefs: typeDefs,
  userResolvers: resolvers,
};
