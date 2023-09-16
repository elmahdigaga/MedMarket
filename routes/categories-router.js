const express = require("express");
const categoriesController = require("../controllers/categories-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");
const { idValidator } = require("../middlewares/validators/id-validator");
const {
    categoryValidator,
} = require("../middlewares/validators/category-validator");
const { requireLogin, isAdmin } = require("../middlewares/auth");

const router = express.Router();

router.get(
    "/",
    requireLogin,
    isAdmin,
    catchAsyncErr(categoriesController.getCategories)
);
router.get(
    "/:id",
    requireLogin,
    isAdmin,
    idValidator,
    catchAsyncErr(categoriesController.getCategoryById)
);
router.post(
    "/",
    requireLogin,
    isAdmin,
    categoryValidator,
    catchAsyncErr(categoriesController.postCategory)
);
router.patch(
    "/:id",
    requireLogin,
    isAdmin,
    idValidator,
    categoryValidator,
    catchAsyncErr(categoriesController.patchCategory)
);
router.delete(
    "/:id",
    requireLogin,
    isAdmin,
    idValidator,
    catchAsyncErr(categoriesController.deleteCategory)
);

module.exports = router;
