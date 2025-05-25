require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");

const app = express();

app.use(cors());
app.use(express.json());
const port = process.env.PORT || 3000;

const uri = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_KEY}@cluster0.gjuhdnk.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)

    const dbCollection = client
      .db("RoomMateFinderDbUser")
      .collection("userPost");

    app.post("/user-post", async (req, res) => {
      const userPost = req.body;
      const result = await dbCollection.insertOne(userPost);
      res.send(result);
    });

    app.get("/user-post", async (req, res) => {
      const filter = { availability: "Available" };
      const getPost = dbCollection.find(filter).limit(6);
      const result = await getPost.toArray();
      res.send(result);
    });

    app.get("/user-post-all", async (req, res) => {
      const getPost = dbCollection.find();
      const result = await getPost.toArray();
      res.send(result);
    });

    app.get("/user-post/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await dbCollection.findOne(query);
      res.send(result);
    });
    app.get("/user-post-email/:email", async (req, res) => {
      const email = req.params.email;
      const query = { email: email };
      const result = await dbCollection.find(query).toArray();
      res.send(result);
    });

    app.patch("/user-post/:id", async (req, res) => {
      const id = req.params.id;

      const filter = { _id: new ObjectId(id) };

      const upDateDog = {
        $inc: { like: 1 },
      };
      const result = await dbCollection.updateOne(filter, upDateDog);

      res.send(result);
    });

    app.put("/user-post/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const userPost = req.body;
      const upDateDog = {
        $set: userPost,
      };
      const result = await dbCollection.updateOne(query, upDateDog);
      res.send(result);
    });

    app.delete("/user-post/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await dbCollection.deleteOne(query);
      res.send(result);
    });
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {});
