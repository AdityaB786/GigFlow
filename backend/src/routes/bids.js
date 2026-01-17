
import express from "express";
import mongoose from "mongoose";
import Bid from "../models/Bid.js";
import Gig from "../models/Gig.js";
import auth from "../middleware/auth.js";
const r=express.Router();

r.post("/",auth,async(req,res)=>{
 res.json(await Bid.create({...req.body,freelancerId:req.user.userId}));
});

r.get("/:gigId",auth,async(req,res)=>{
 res.json(await Bid.find({gigId:req.params.gigId}));
});

r.patch("/:bidId/hire",auth,async(req,res)=>{
 const s=await mongoose.startSession();s.startTransaction();
 try{
  const bid=await Bid.findById(req.params.bidId).session(s);
  const gig=await Gig.findOne({_id:bid.gigId,status:"open"}).session(s);
  if(!gig) throw "closed";
  await Bid.updateOne({_id:bid._id},{status:"hired"},{session:s});
  await Bid.updateMany({gigId:gig._id,_id:{$ne:bid._id}},{status:"rejected"},{session:s});
  await Gig.updateOne({_id:gig._id},{status:"assigned"},{session:s});
  await s.commitTransaction();
  res.json({ok:true});
 }catch(e){await s.abortTransaction();res.status(400).json(e);}
});
export default r;
