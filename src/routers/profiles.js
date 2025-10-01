const express = require('express')

const profileRoutes= express.Router()

const {userAuth}=require("../middlewares/auth")

    profileRoutes.get("/profile", userAuth, async (req,res)=>{

        try {
        const user= req.user;
        res.send(user)
                   
        } catch (err) {
            res.status(400).send("ERROR : " + err.message)            
        }       
    })   

    module.exports= profileRoutes;