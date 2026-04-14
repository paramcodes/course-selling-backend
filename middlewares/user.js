import {User} from "../db/index.js";
import jwt from "jsonwebtoken";

async function userMiddleware(req,res,next){
    const authHeader = req.headers["authorization"];
    const token = authHeader.split(" ")[1];
    const users = jwt.verify(token,"wow");
    const username = users.username || req.headers["username"];
    const password = users.password || req.headers["password"];
    const user = await User.findOne({username,password});
    if(!user)res.json({message:"User not Found"});
    req.user = user;
    next();
}

export default userMiddleware;