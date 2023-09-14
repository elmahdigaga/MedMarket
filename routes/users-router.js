const express = require("express");
const usersController = require("../controllers/users-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");

const router = express.Router();

router.get("/", catchAsyncErr(usersController.getUsers));
router.get("/:id", catchAsyncErr(usersController.getUserById));
router.post("/", catchAsyncErr(usersController.postUser));
router.patch("/:id", catchAsyncErr(usersController.patchUser));
router.delete("/:id", catchAsyncErr(usersController.deleteUser));

module.exports = router;
