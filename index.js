// NPM Modules
const express = require("express");
require("dotenv").config();

// Local Modules
const { connectDatabase } = require("./config/database");
const usersRouter = require("./routes/users-router");

const app = express();
const port = process.env.PORT || 3000;

connectDatabase();

app.use("/api/users", usersRouter);

app.get("/", (req, res) => {
    res.send({ message: "Hello World" });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
