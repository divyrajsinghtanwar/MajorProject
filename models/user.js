const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose").default;  

const userSchema = new Schema({
    email:{
        type:String,
        required:true
    }
});
userSchema.plugin(passportLocalMongoose); //it automatically implement user,hasing ,salting and hash passport even if we not declared
module.exports=mongoose.model("User",userSchema);