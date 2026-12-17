const express =require("express");
const router = express.Router();
const wrapAsync = require("../wrapAsync");
const listing = require("../models/listining");
const Review = require("../models/review");
const {validateReview, isLoggedIn, isReviewAuthor}=require("../middleware.js")
const reviewController = require("../controllers/reviews.js");


router.delete("/list/:id/review/:reviewId",
    isLoggedIn,
    isReviewAuthor,
    wrapAsync(reviewController.destroyReview));

router.post("/list/:id/review",isLoggedIn,validateReview, wrapAsync(reviewController.createReview));
module.exports = router