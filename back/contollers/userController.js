import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

import 'dotenv/config';

import { check, validationResult } from "express-validator";



export async function registerUser(req, res) {
    const errors = validationResult(req);
    if(!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array() });
    }
    const { email, 
        password,
       username,
       channel,
        image
        
      } = req.body;
    try {
        let user = await User.findOne({ 
            email: req.body.email,
        })

        if(user) {
            return res.status(400).json({message: "User already exists"});
        }
        
            
       
        else{
            const newUser = await User.create({ email, password,
              username,
              channel,

              
              image
            });

        
        newUser.save();

        }
        const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET_KEY,{
            expiresIn: "1d",
        });

        res.cookie("auth_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 86400000,
        })
        return res.sendStatus(200);
    } catch (error) {
        console.log(error);
       return res.status(500).send({message: "something went wrong"});
    }
};

export async function loginUser(req, res) {
    const errors = validationResult(req)
    if(!errors.isEmpty()) {
        return res.status(400).json({ message: errors.array() })
    }

    const { email, password} = req.body;
    
    try{
        const user = await User.findOne({ email })
        if(!user) {
            return res.status(400).json({ message: "Invalid Credentials" });
        }
        
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch) {
            return res.status(400).json({ message: "Inavlid Credentials" })
        }        
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET_KEY ,{
            expiresIn: "1d",
        });
        return res.json({ token,user })

  
    } catch (error){
        console.log(error);
        return res.status(500).json({ message: "Something went wrong" });
    }
}
export default {registerUser,loginUser}