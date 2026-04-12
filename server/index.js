require("dotenv").config();
const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { userTypeDefs, userResolvers } = require("./schemas/user");
const { postTypeDefs, postResolvers } = require("./schemas/post");
const { followTypeDefs, followResolvers } = require("./schemas/follow");
const { verifyToken } = require("./helpers/jwt");
const UserModel = require("./models/UserModel");

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolvers, followResolvers],
  introspection: true,
});

const port = process.env.PORT || 3000;

startStandaloneServer(server, {
  listen: { port: port },
  context: ({ req }) => {
    return {
      auth: async () => {
        const authorization = req.headers.authorization;

        if (!authorization) {
          throw new Error("Please login first");
        }

        const [type, token] = authorization.split(" ");

        if (type !== "Bearer" || !token) {
          throw new Error("Please login first");
        }

        try {
          const decoded = verifyToken(token);
          const user = await UserModel.findByUsername(decoded.username);
          return user;
        } catch (error) {
          throw new Error("Invalid token");
        }
      },
    };
  },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
