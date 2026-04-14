import { Router } from "express";
import adminMiddleware from "../middlewares/admin.js"
import {Admin,Course, User} from "../db/index.js";
import jwt from "jsonwebtoken";

const secret = "wow";
const router = Router();

router.post('/signup',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    const admin = new Admin({username,password});
    admin.save();
    res.send("Admin Created Successfully");
})

router.post('/signin',(req,res)=>{
    const {username,password} = req.body;
    const user = User.findOne({username});
    if(!user)res.status(404).json({message:"Admin not Found"});
    const token = jwt.sign({username,password},secret);
    res.json({yourtoken:token});
})

router.post('/course',adminMiddleware,(req,res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];
    const title = req.body.title;
    const description = req.body.description;
    const price = req.body.price;
    const imageLink = req.body.imagelink;
    const newCourse = new Course({title,description,price,imageLink,published:true})
    newCourse.save();
    res.json({message:"Course created Successfully",courseId:newCourse._id})
})

router.get('/course',adminMiddleware,async(req,res)=>{
    const username = req.headers["username"];
    const password = req.headers["password"];
    const courses = await Course.find({});
    res.json({courses})
})

export default router;