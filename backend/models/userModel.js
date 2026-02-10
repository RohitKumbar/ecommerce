import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    firstName:{type:String, required:true},
    lastName:{type:String, required:true},
    profilePic:{type:String, default:""},// cloduinarry image url
    profilePicPublicID:{type:String, default:""},// cloduinarry Public_id for deletion
    email:{type:String, required:true, unique:true},
    password:{type:String, required:true},
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    token:{type:String, default:null},
    isverified:{type:Boolean, default:false},
    isLoggedIn:{type:Boolean, default:false},
    otp:{type:String, default:null},
    otpExpiry:{type:Date, default:null},
    address:{type:String},
    city:{type:String},
    zipCode:{type:String},
    phoneNo:{type:String},
},{timestamps:true})

 const User = mongoose.model("user", userSchema)
export default User


