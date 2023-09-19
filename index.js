// NPM Modules
const express = require("express");
const cookieParser = require("cookie-parser");
const fileUpload = require("express-fileupload");
require("dotenv").config();

// Local Modules
const { connectDatabase } = require("./config/database");
const { errorHandler } = require("./middlewares/error-handler");
const usersRouter = require("./routes/user-router");
const authRouter = require("./routes/auth-router");
const categoryRouter = require("./routes/category-router");
const productRouter = require("./routes/product-router");

// Config
const app = express();
const port = process.env.PORT || 3000;

// Connect to the database
connectDatabase();

// Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
    fileUpload({
        limits: {
            fileSize: 10000000, // 10MB
        },
        abortOnLimit: true,
    })
);

// Routes
app.use("/api/users", usersRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/products", productRouter);
app.use("/api", authRouter);

// Error handling middleware
app.use(errorHandler);

// Start the server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
