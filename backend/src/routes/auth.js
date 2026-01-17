
import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
const r=express.Router();

r.post("/register",async(req,res)=>{
 const {name,email,password}=req.body;
 const hash=await bcrypt.hash(password,10);
 await User.create({name,email,password:hash});
 res.json({ok:true});
});

r.post("/login",async(req,res)=>{
 const {email,password}=req.body;
 const u=await User.findOne({email});
 if(!u||!await bcrypt.compare(password,u.password)) return res.sendStatus(401);
 const t=jwt.sign({userId:u._id},process.env.JWT_SECRET);
 res.cookie("token",t,{httpOnly:true});
 res.json({userId:u._id});
});
export default r;
