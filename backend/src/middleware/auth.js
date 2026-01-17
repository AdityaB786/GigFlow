import jwt from "jsonwebtoken";
export default (req,res,next)=>{
 const t=req.cookies.token;
 if(!t) return res.sendStatus(401);
 req.user=jwt.verify(t,process.env.JWT_SECRET);
 next();
};