require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// 🔌 Connect MongoDB
mongoose.connect("mongodb://fatimazherk:fbahsmwklh@ac-cbnosj6-shard-00-00.pbnnd9e.mongodb.net:27017,ac-cbnosj6-shard-00-01.pbnnd9e.mongodb.net:27017,ac-cbnosj6-shard-00-02.pbnnd9e.mongodb.net:27017/?ssl=true&replicaSet=atlas-6im9or-shard-0&authSource=admin&appName=Cluster0")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));


// 🧾 Schema
const summarySchema = new mongoose.Schema({
  text: String,
  summary: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const Summary = mongoose.model("Summary", summarySchema);


// 📥 Save summary
app.post("/save", async (req, res) => {
  console.log("DATA RECEIVED:", req.body); // 👈 add this

  const data = new Summary(req.body);
  await data.save();

  res.json(data);
});


// 📤 Get summaries
app.get("/summaries", async (req, res) => {
  try {
    const data = await Summary.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).send("Error fetching data");
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));