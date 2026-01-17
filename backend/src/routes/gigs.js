
import express from "express";
import Gig from "../models/Gig.js";
import auth from "../middleware/auth.js";
const r=express.Router();

r.get("/",async(req,res)=>{
 res.json(await Gig.find({status:"open"}));
});

r.post("/",auth,async(req,res)=>{
 res.json(await Gig.create({...req.body,ownerId:req.user.userId}));
});
export default r;
