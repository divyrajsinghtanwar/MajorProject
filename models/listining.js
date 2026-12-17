const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const review = require("./review.js");
const { required } = require('joi');
const listeningSchema  = new Schema({
    title:{
        type :  String,
        required :true,
    },
    description:{
        type:String,

    },
    image: {
    filename: {
        type: String,
        default: "listingimage"
    },

    url: {
        type: String,
        default: "https://unsplash.com/photos/terracotta-roofs-overlook-a-village-lake-and-distant-mountains-hECt_6lnOLk",
        set: (v) =>
            v === ""
                ? "https://unsplash.com/photos/terracotta-roofs-overlook-a-village-lake-and-distant-mountains-hECt_6lnOLk"
                : v,
    }
    },
    price:{
        type:Number,
    },
    location:{
        type:String,
        
    },

    geometry:{
        type:{
            type:String,
            enum:["Point"],
            required:true
        },
        coordinates:{
            type:[Number],
            required:true
        },
    },

    category: {
    type: String,
    enum: [
        "Trending",
        "Rooms",
        "Iconic Cities",
        "Mountains",
        "Castles",
        "Amazing Pools",
        "Camping",
        "Farms",
        "Arctic"
    ],
    required: true
},

    country:{
        type:String,

    },
    review:[{
        type:Schema.Types.ObjectId,
        ref:"Review"
    },],  
    owner:{
        type :Schema.Types.ObjectId,
        ref:"User",
    },
});
// Delete all reviews when listing is deleted
listeningSchema.post("findOneAndDelete", async (listing) => {

    if (listing) {
        await review.deleteMany({
            _id: {
                $in: listing.review
            }
        });
    }

});

const listing = mongoose.model("listing",listeningSchema);
module.exports = listing;