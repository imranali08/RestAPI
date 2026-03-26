require("dotenv").config();
const express = require("express");
const App = express();
const connectDB = require("./db/connect");

const PORT = process.env.PORT || 5000;

const Products_routes = require("./Routes/products");

App.get("/", (req,res) => {
  res.send("Hi, I am live");
});

// midleware or to send route

App.use("/api/products", Products_routes);

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URI);
    App.listen( PORT, () => {
      console.log(`${PORT} Yes, I am connected`);
    });
  } catch (error) {
    console.log(error);
  }
}

start();