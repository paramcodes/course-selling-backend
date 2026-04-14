import { Router } from "express";
import userMiddleware from "../middlewares/user.js";
import {Course, User} from "../db/index.js";
import jwt from "jsonwebtoken";

const secret = "wow";
const router = Router();

router.post('/signup',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    const user = new User({username,password});
    user.save();
    res.json({message:"User created Successfully"});
})

router.post('/signin',(req,res)=>{
    const {username,password} = req.body;
    const user = User.findOne({username});
    if(!user)res.status(404).json({message:"User not Found"});
    const token = jwt.sign({username,password},secret);
    res.json({token});
})

router.get('/courses',userMiddleware,async (req,res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];
    const courses = await Course.find({published:true});
    res.json({courses})
})

router.post('/courses/:courseId',userMiddleware,async(req,res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];
    const course = await Course.findById(req.params.courseId);
    if(!course)res.status(404).json({message:"Course not Found"});
    req.user.purchasedcourses.push(course._id);
    await req.user.save();
    res.json({message:"Course Purchased Successfully"});
})

router.get('/purchasedcourses',userMiddleware,async (req,res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];
    const user = await User.findById(req.user._id).populate("purchasedcourses");
    res.json({purchasedcourses:user.purchasedcourses});
})

export default router;