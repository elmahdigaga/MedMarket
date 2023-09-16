const express = require("express");
const usersController = require("../controllers/users-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");
const { idValidator } = require("../middlewares/validators/id-validator");
const { userValidator } = require("../middlewares/validators/user-validator");
const { requireLogin, isAuth, isAdmin } = require("../middlewares/auth");

const router = express.Router();

router.get("/", requireLogin, isAdmin, catchAsyncErr(usersController.getUsers));
router.get(
    "/:id",
    requireLogin,
    isAuth,
    idValidator,
    catchAsyncErr(usersController.getUserById)
);
router.post(
    "/",
    requireLogin,
    isAdmin,
    userValidator,
    catchAsyncErr(usersController.postUser)
);
router.patch(
    "/:id",
    requireLogin,
    isAuth,
    idValidator,
    userValidator,
    catchAsyncErr(usersController.patchUser)
);
router.delete(
    "/:id",
    requireLogin,
    isAuth,
    idValidator,
    catchAsyncErr(usersController.deleteUser)
);

module.exports = router;
