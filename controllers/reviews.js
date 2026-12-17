const listing = require("../models/listining");
const Review = require("../models/review");

module.exports.createReview = async (req, res) => {
    const { id } = req.params;
    const idlist = await listing.findById(id);
    const newReview = new Review(req.body.review);
    newReview.author =req.user._id;
    idlist.review.push(newReview);
    await newReview.save();
    await idlist.save();
    req.flash("success","New review added!");
    res.redirect(`/list/${id}`);
};

module.exports.destroyReview = async (req, res) => {
        const { id, reviewId } = req.params;
        await listing.findByIdAndUpdate(
            id,
            {
                $pull: {
                    review: reviewId
                }
            }
        );
        await Review.findByIdAndDelete(reviewId);
        req.flash("success", "Review deleted!");
        res.redirect(`/list/${id}`);
    };