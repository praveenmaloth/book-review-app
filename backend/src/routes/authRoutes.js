import express from "express";
import User from "../models/User.js";
import jwt from "jsonwebtoken";


const router = express.Router();

const generateToken = (userId)=>{
      return jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: "15d"});
}

router.post("/register" , async (req,res)=>{
    try {
        const {password , username , email} = req.body;

        if(!password || !username || !email){
        res.status(400).send("All fields are required");
        }

        if(password.length < 6){
        res.status(400).send("password should be atleast 6 charecters long");
        }

        if(username.length < 3){
        res.status(400).send("username should be atleast 3 charecters long");
        }

        // check if the user already exist

        const existingEmail = await User.findOne({email});

        if(existingEmail){
            res.status(400).send("Email already exists");
        }

        const existingUser = await User.findOne({username});

        if(existingUser){
            res.status(400).send("username already exists");
        }

        const profileImage = `https://api.dicebear.com/9.x/avataaars/svg?seed=${username}`;

        const user = new User({
            email,
            username,
            password,
            profileImage,
        })

        await user.save();

        const token = generateToken(user._id);

        res.status(201).json({
            token,
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                profileImage: user.profileImage,
            },
        });
        
    } catch (error) {
        console.log("Error in register rote" , error);
        res.status(500).send("Internal server error");
    }
    
});

router.post("/login" , (req,res)=>{
    res.send("login");
});

export default router;
