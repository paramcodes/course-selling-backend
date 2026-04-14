import express from "express";
import adminRouter from "./routes/admin.js";
import userRouter from "./routes/user.js";

const app = express();
app.use(express.json());
app.use('/admin',adminRouter);
app.use('/user',userRouter);

app.listen(3000,()=>{
    console.log("App is listening on PORT:3000 or like");
})