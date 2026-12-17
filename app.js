const dns = require("node:dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

require("dotenv").config();

const express = require("express");
const app = express();
const  mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const listingsRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const session = require("express-session")
const MongoStore = require("connect-mongo").default;
const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User =require("./models/user.js")



app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));
app.use((req, res, next) => {
    res.locals.mapToken = process.env.MAP_TOKEN;
    next();
});

const dbURL = process.env.MONGO_URL;

const store = MongoStore.create({
    mongoUrl: dbURL,
    crypto: {
        secret: process.env.SECRET,
    },
    touchAfter: 24 * 3600,
});

store.on("error", (err) => {
    console.log("Error in Mongo session store:", err);
});

const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000, // this will store cookies for 7 day in 1 day there is 24 hrs and in 1 hr there is 60 min in 1 min there is 60 sec in 1 sec there is 1000ms
        maxAge:7 * 24 * 60 * 60 * 1000,
        httpOnly:true , //for security
    },
}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize()); //middleware that initialize passport
app.use(passport.session());// not require to login again and agian at each request user must login onces a session
passport.use(new LocalStrategy(User.authenticate()))  //all user athenticate by local strategy by athenticate() method 
passport.serializeUser(User.serializeUser());  //all user information want to store it in session
passport.deserializeUser(User.deserializeUser());  //after complete/over of session if we want to delete/remove from session 



main()
.then(()=>{
 console.log("success");
})
.catch((err)=>{
    console.log(err)
})
async function main() {
    await mongoose.connect(dbURL);
}

app.get("/",(req,res)=>{
    res.send("welcome to major project");
});

app.use((req,res,next)=>{
    res.locals.success = req.flash("success"); //if any success message come in req.flash 
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user; //all user info stored in currUser to used in navbar.ejs for login and singup
    next();
});

app.use("/",listingsRouter);
app.use("/",reviewRouter);
app.use("/",userRouter);

app.use((err, req, res, next) => {
  const { status = 500, message = "Something went wrong" } = err;

  res.status(status).render("error.ejs", { message });
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log("server is listening on port " + PORT);
});

