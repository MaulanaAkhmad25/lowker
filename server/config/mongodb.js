require("dotenv").config();
const { MongoClient, ServerApiVersion } = require("mongodb");
// const uri =
//   "mongodb+srv://maulanaakhmad:<db_password>@cluster0.bcbxomc.mongodb.net/?appName=Cluster0";
const uri = process.env.MONGODB_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri);
const database = client.db("social_media_app");

module.exports = { database };

// async function run() {
//   try {
//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log(
//       "Pinged your deployment. You successfully connected to MongoDB!",
//     );
//   } finally {
//     // Ensures that the client will close when you finish/error
//     await client.close();
//   }
// }
// run().catch(console.dir);
