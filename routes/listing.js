const express =require("express");
const multer = require("multer");
const {storage}=require("../cloudConfig.js")
const upload = multer({storage})
const router = express.Router();
const wrapAsync = require("../wrapAsync");
const listing = require("../models/listining");
const {isLoggedIn, isOwner,validateListing, }=require("../middleware.js");

const listingController = require("../controllers/listings.js");

router.route("/list")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,upload.single("listing[image]"),validateListing,wrapAsync(listingController.createListing));


router.get("/list/new", isLoggedIn, listingController.randerNewForm);

router.route("/list/:id")
.get(isLoggedIn, listingController.showListing)
.put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.destroyListing));

router.get("/list/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm));

module.exports = router;