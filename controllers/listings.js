const  listing = require("../models/listining");
const Review = require("../models/review");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding')

const MapToken = process.env.MAP_TOKEN;
const geocodingclient = mbxGeocoding({accessToken:MapToken})

module.exports.index = async (req, res) => {

    const { category } = req.query;

    const filter = {};

    if (category) {
        filter.category = category;
    }

    const allisting = await listing.find(filter);

    res.render("listing/index.ejs", {
        allisting,
        selectedCategory: category || "All"
    });
};
module.exports.randerNewForm = async (req,res)=>{
    res.render("listing/new.ejs");
};

module.exports.showListing = async (req, res) => {
    const { id } = req.params;
    const idlist = await listing
        .findById(id)
        .populate("owner")
        .populate({
            path: "review",
            populate: {
                path: "author"
            }
        });

    if (!idlist) {
        req.flash("error", "Listing does not exist");
        return res.redirect("/list");
    }
res.render("listing/show.ejs", {
    idlist,
    mapToken: process.env.MAP_TOKEN
});
};

module.exports.createListing = async (req, res) => {
    let response = await geocodingclient.forwardGeocode({
        query:req.body.listing.location
    })
    .send();

    if (!req.file) {
        req.flash("error", "Please upload an image");
        return res.redirect("/list/new");
    }

    const newlisting = new listing(req.body.listing);
    newlisting.owner = req.user._id;
    newlisting.image = {
        url: req.file.path,
        filename: req.file.filename
    };
    newlisting.geometry = response.body.features[0].geometry;

    let savedListing = await newlisting.save();
    console.log(savedListing)

    req.flash("success", "New listing created!");
    res.redirect("/list");
};
module.exports.renderEditForm = async (req,res)=>{
  const {id} = req.params;
  const idlist=await listing.findById(id);
   if(!idlist){
        req.flash("error","lisitng you are accessing is not exist");
        res.redirect("/list");
    }
  res.render("listing/edit.ejs",{idlist})
};

module.exports.updateListing = async (req, res) => {
    const { id } = req.params;

    const updatedListing = await listing.findByIdAndUpdate(
        id,
        req.body.listing,
        { new: true, runValidators: true }
    );

    if (!updatedListing) {
        req.flash("error", "Listing does not exist");
        return res.redirect("/list");
    }

    if (req.file) {
        updatedListing.image = {
            url: req.file.path,
            filename: req.file.filename
        };

        await updatedListing.save();
    }

    req.flash("success", "Listing updated!");
    res.redirect(`/list/${id}`);
};

module.exports.destroyListing = async (req,res)=>{
    let {id}=req.params;
    const deletelist = await listing.findByIdAndDelete(id);
    req.flash("success","listing deleted!");
    res.redirect("/list");
};