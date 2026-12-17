const User = require("../models/user")

module.exports.renderSignupForm = (req , res) =>{
    res.render("users/signup.ejs");
};

module.exports.signup = async(req,res)=>{
try{    
let {username,email,password}=req.body;
const newUser = new User({email,username});
const registeredUser = await User.register(newUser,password);
console.log(registeredUser);
req.login(registeredUser,(err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","welcome to FlowWay");
    res.redirect("/list");
});
}catch(e){
    req.flash("error",e.message);
    res.redirect("/signup");
}
};

module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login =async(req,res)=>{   //use as middleware too check existence of user
    req.flash("success","Welcome to FlowWay");
    let redirectUrl = res.locals.redirectUrl  || "/list"
    res.redirect(redirectUrl);
};

module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out!");
        res.redirect("/list");
    });
};


