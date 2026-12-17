const {listingSchema,reviewSchema}=require("./schema.js");
const listing = require("./models/listining");
const ExpressError = require("./utils/ExpressError");
const review= require("./models/review.js");

module.exports.isLoggedIn = (req,res,next)=>{
    if (!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error","you must be logged in to create listing");
        return res.redirect("/login")
    }
    next();
};

module.exports.saveRedirectUrl = (req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
    };
    next();
}
module.exports.isOwner = async (req, res, next) => {

    const { id } = req.params;

    const listingData = await listing.findById(id);

    if (!listingData) {
        req.flash("error", "Listing not found");
        return res.redirect("/list");
    }

    if (!req.user) {
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    }

    if (!listingData.owner) {
        req.flash("error", "This listing has no owner");
        return res.redirect(`/list/${id}`);
    }

    if (!listingData.owner.equals(req.user._id)) {
        req.flash("error", "You don't have permission");
        return res.redirect(`/list/${id}`);
    }

    next();
};
module.exports.isReviewAuthor = async (req, res, next) => {
    const { id, reviewId } = req.params;
    const reviewData = await review.findById(reviewId);
    if (!reviewData) {
        req.flash("error", "Review not found");
        return res.redirect(`/list/${id}`);
    }
    if (!req.user) {
        req.flash("error", "You must be logged in");
        return res.redirect("/login");
    }
    if (!reviewData.author) {
        req.flash("error", "This review has no author");
        return res.redirect(`/list/${id}`);
    }
    if (!reviewData.author.equals(req.user._id)) {
        req.flash("error", "You don't have permission");
        return res.redirect(`/list/${id}`);
    }
    next();
};

module.exports.validateListing = (req,res,next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errmsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(404,errmsg);
    }else{
        next();
    }

};

module.exports.validateReview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errmsg = error.details.map((el)=>el.message).join(",");
        throw new ExpressError(404,errmsg);
    }else{
        next();
    }

};
