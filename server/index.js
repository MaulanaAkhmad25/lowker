const { ApolloServer } = require("@apollo/server");
const { startStandaloneServer } = require("@apollo/server/standalone");
const { userTypeDefs, userResolvers } = require("./schemas/user");
const { postTypeDefs, postResolvers } = require("./schemas/post");
const { followTypeDefs, followResolvers } = require("./schemas/follow");

const books = [
  {
    title: "The Awakening",
    author: "Kate Chopin",
  },
  {
    title: "City of Glass",
    author: "Paul Auster",
  },
];

// const typeDefs = `#graphql

//   type Book {
//     title: String
//     author: String
//   }

//   type Author {
//     id: ID
//     name: String
//     age: Int
//     isActive: Boolean
//   }

//   type Query {
//     books: [Book]
//     authors: [Author]
//     booksByTitle(title: String): [Book]
//   }
// `;

// const resolvers = {
//   Query: {
//     books: () => {
//       return books;
//     },
//     authors: () => {
//       return [
//         {
//           id: "1",
//           name: "Momol",
//           age: 26,
//           isActive: true,
//         },
//         {
//           id: "2",
//           name: "Bambang",
//           age: 45,
//           isActive: true,
//         },
//       ];
//     },
//     booksByTitle: (_, args) => {
//       const { title } = args;
//       const filteredBooks = books.filter((el) =>
//         el.title.toLowerCase().includes(title.toLowerCase()),
//       );
//       return filteredBooks;
//     },
//   },
// };

const server = new ApolloServer({
  typeDefs: [userTypeDefs, postTypeDefs, followTypeDefs],
  resolvers: [userResolvers, postResolvers, followResolvers],
});

startStandaloneServer(server, {
  listen: { port: 3000 },
}).then(({ url }) => {
  console.log(`🚀  Server ready at: ${url}`);
});
