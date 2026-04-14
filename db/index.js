import mongoose from "mongoose";

await mongoose.connect("mongodb+srv://course:course@cluster0.eyxcg4p.mongodb.net/?appName=Cluster0")

const Schema = mongoose.Schema;

const AdminSchema = new Schema({
    username:String,
    password:String
});

const UserSchema = new Schema({
    username:String,
    password:String,
    purchasedcourses:[{type:mongoose.Schema.Types.ObjectId,ref:"Course"}]
});

const CourseSchema = new Schema({
    title:String,
    description:String,
    price:Number,
    imagelink:String,
    published:Boolean
});

const Admin = mongoose.model('Admin',AdminSchema);

const User = mongoose.model('User',UserSchema);

const Course = mongoose.model('Course',CourseSchema);

export {Admin,User,Course};