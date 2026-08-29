import express from "express";
import { getUser,createUser,getUsers } from "./user/userController.js"; 
import connectDB from "./Database/dbConnection.js";

connectDB();

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  console.log(req.ip);
  res.send("Hello World!o i am the endpoint /");
});

app.get("/user", async (req, res) => {
  const users = await getUser();
  res.send(users);
});

app.get("/user", (req, res) => {
  res.send(getUser(req.query.name));
});

app.post("/user", async (req, res) => {
  try {
    const user = await createUser(req.body);
    res.status(201).send(user);
  } catch (error) {
    res.status(400).send({ error: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});