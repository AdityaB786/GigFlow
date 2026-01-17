
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import auth from "./src/routes/auth.js";
import gigs from "./src/routes/gigs.js";
import bids from "./src/routes/bids.js";

dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", auth);
app.use("/api/gigs", gigs);
app.use("/api/bids", bids);

mongoose.connect(process.env.MONGO_URI)
  .then(()=>app.listen(5000,()=>console.log("Backend on 5000")));
