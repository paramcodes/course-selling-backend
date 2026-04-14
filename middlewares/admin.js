import {Admin} from "../db/index.js"
import jwt from "jsonwebtoken";

async function adminMiddleware(req,res,next){
    const authHeader = req.headers["authorization"];
    if(!authHeader)res.status(403).json({message:"Authrization header missing"});
    const token = authHeader.split(" ")[1];
    const user = jwt.verify(token,"wow");
    const username = user.username || req.headers["username"];
    const password = user.password || req.headers["password"];
    const admin = await Admin.findOne({username,password});
    if(!admin)return res.json({message:"Not Found"});
    next();
}

export default adminMiddleware;