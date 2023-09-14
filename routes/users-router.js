const express = require("express");
const usersController = require("../controllers/users-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");

const router = express.Router();

router.get("/", catchAsyncErr(usersController.getUsers));
router.get("/:id", catchAsyncErr(usersController.getUserById));
router.post("/");
router.patch("/:id");
router.delete("/:id");

module.exports = router;
