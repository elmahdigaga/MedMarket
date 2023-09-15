const express = require("express");
const usersController = require("../controllers/users-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");
const { idValidator } = require("../middlewares/validators/id-validator");
const { userValidator } = require("../middlewares/validators/user-validator");

const router = express.Router();

router.get("/", catchAsyncErr(usersController.getUsers));
router.get("/:id", idValidator, catchAsyncErr(usersController.getUserById));
router.post("/", userValidator, catchAsyncErr(usersController.postUser));
router.patch(
    "/:id",
    idValidator,
    userValidator,
    catchAsyncErr(usersController.patchUser)
);
router.delete("/:id", idValidator, catchAsyncErr(usersController.deleteUser));

module.exports = router;
