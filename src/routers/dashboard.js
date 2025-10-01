const express = require('express')

const dashboardRouter= express.Router()

const Dashboard = require('../models/dashboard')
const multerConfig= require("../utils/multerConfig")

 dashboardRouter.post("/dashboard", multerConfig, async(req,res)=>{
        try {
            const {title}=req.body;   
                         
             const imagePaths = req.files.map(file => file.path);

             const dashboard = new Dashboard({title,imageUrl: imagePaths})
       

      await dashboard.save();
      res.send("dashboard added sucessfully save")
            
        } catch (err) {
            res.status(400).send("ERROR : " + err.message)            
        }
    })

    module.exports = dashboardRouter;