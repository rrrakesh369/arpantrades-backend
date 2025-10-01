const express = require('express')
const userRouter= express.Router()

const User= require('../models/user')



userRouter.get("/user", async (req,res)=>{
    const userEmail=req.body.emailId;

    try {
            const users= await User.findOne({emailId: userEmail});
            if(!users){
                res.status(404).send("User not found")
            }else{
                res.send(users);
            }

        // const users= await User.find({emailId: userEmail});
        // if(users.length===0){
        //     res.status(404).send("user not found")
        // }else{
        //     res.send(users);
        // }
        
    } catch (err) {
        res.status(404).send("something went wrong")
        
    }
})


userRouter.get("/feed", async (req,res)=>{
    try {
        const users= await User.find({});
        res.send(users);
        
    } catch (err) {
        err.status(400).send("Some thing went wrong")
    }
})


userRouter.delete("/user" , async (req,res)=>{
    const userId=req.body.userId;

    try {
        const user= await User.findByIdAndDelete(userId);

        res.send("User deleted Sucessfully")
        
    }catch (err) {
        err.status(400).send("Some thing went wrong")
    }
})


userRouter.patch("/user/:userId", async (req,res)=>{
    const userId=req.params?.userId;
    const data= req.body;

   try {
    const ALLOWED_UPDATES=["photoUrl","gender","age","skills","lastName", "firstName"];

    const isUpdateAllowed = Object.keys(data).every((k) =>
        ALLOWED_UPDATES.includes(k)
    );

    if(!isUpdateAllowed) {
        throw new Error("Update Not Allowed")
    }

    if(data?.skills.length>10){
        throw new Error("Skills cannot be more then 10 ")
    }

    const user= await User.findByIdAndUpdate({_id: userId}, data ,{
            returnDocument: "after",
            runValidators: true,
        });
        // console.log(user)
        res.send("User Update Successfull")
        
    } catch (err) {
        res.status(400).send("Update Failed: " + err.message)
        
    }
})

module.exports = userRouter;