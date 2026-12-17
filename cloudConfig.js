require("dotenv").config({override:true});

const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API,
    api_secret: process.env.CLOUD_API_SECRET
});

console.log("Cloudinary config:", {
    cloud: cloudinary.config().cloud_name,
    keyLast4: String(cloudinary.config().api_key).slice(-4)
});

const storage = new CloudinaryStorage({
    cloudinary,
    params: {
        folder: "FlowWay_DEV",
        allowed_formats: ["png", "jpg", "jpeg"]
    }
});

module.exports = { cloudinary, storage };