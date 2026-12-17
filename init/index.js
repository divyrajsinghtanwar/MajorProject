const mongoose = require('mongoose');
const listing = require("../models/listining");
const alldata = require("./data.js");

main()
.then(()=>{
 console.log("success");
})
.catch((err)=>{
    console.log(err);
});
async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/flowway');
};
const initDB = async ()=>{
    await listing.deleteMany({});
   alldata.data = alldata.data.map((obj)=>({...obj,owner:new mongoose.Types.ObjectId("6ab2b9a0aebcc17e876af176"),}));
    await listing.insertMany(alldata.data);
};
initDB();