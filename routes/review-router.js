const express = require("express");
const reviewController = require("../controllers/review-controller");
const { catchAsyncErr } = require("../utils/catch-async-err");
const { idValidator } = require("../middlewares/validators/id-validator");
const {
    reviewValidator,
} = require("../middlewares/validators/review-validator");
const { requireLogin } = require("../middlewares/auth");

const router = express.Router();

router.get("/", catchAsyncErr(reviewController.getReviews));

router.get("/", catchAsyncErr(reviewController.getReviewsByProductId));

router.get(
    "/",
    requireLogin,
    catchAsyncErr(reviewController.getReviewsByUserId)
);

router.get("/:id", idValidator, catchAsyncErr(reviewController.getReviewById));

router.post(
    "/",
    requireLogin,
    reviewValidator,
    catchAsyncErr(reviewController.postReview)
);

router.patch(
    "/:id",
    requireLogin,
    idValidator,
    reviewValidator,
    catchAsyncErr(reviewController.patchReview)
);

router.delete(
    "/:id",
    requireLogin,
    idValidator,
    catchAsyncErr(reviewController.deleteReview)
);

module.exports = router;
