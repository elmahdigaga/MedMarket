// NPM Modules
const express = require("express");
require("dotenv").config();

// Local Modules
const { connectDatabase } = require("./config/database");
const { errorHandler } = require("./middlewares/error-handler");
const usersRouter = require("./routes/users-router");

// Config
const app = express();
const port = process.env.PORT || 3000;

// Connect to the database
connectDatabase();

// Middlewares
app.use(express.json());

// Routes
app.use("/api/users", usersRouter);

// Error handling middleware
app.use(errorHandler);

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
