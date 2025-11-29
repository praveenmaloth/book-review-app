import mongoose from "mongoose";
import bycrypt from "bcryptjs"


const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true
    },
    email:{
        type: String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true,
        minlength: 6
    },
    profileImage:{
        type : String,
        default:""
    }
});

// hash password before saving
userSchema.pre("save" , async function(next){

    if(!this.isModified("password")) return;

    const salt = await bycrypt.genSalt(10);
    this.password = await bycrypt.hash(this.password , salt);

})

const User = mongoose.model("User" ,userSchema);

export default User;