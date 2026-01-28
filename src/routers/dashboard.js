const express = require('express')

const dashboardRouter= express.Router()

const Dashboard = require('../models/dashboard')
const multerConfig= require("../utils/multerConfig")

 dashboardRouter.post("/dashboard", multerConfig, async(req,res)=>{
        try {
            const {title,imageName,imageTitle,imageDescription}=req.body;   

             if (!req.files || req.files.length === 0) {
            return res.status(400).send("No images uploaded.");
        }                         
             const imagePaths = req.files.map(file => file.path);
             const dashboard = new Dashboard({title,imageUrl: imagePaths,imageName,imageTitle,imageDescription})    
      await dashboard.save();
      res.send("dashboard added sucessfully save")            
         res.status(201).send("Dashboard added successfully.");
    } catch (err) {
        res.status(500).send("ERROR: " + err.message);
    }
    })


dashboardRouter.get("/dashboard", async (req, res) => {
  try {
    // Find one document, for example by username or any condition
    
    const data = await Dashboard.findOne(); 

    if (!data) {
      return res.status(404).json({ message: "Dashboard data not found" });
    }

    // Map the image filenames to full URLs or relative paths
    // Assuming your server serves static files from /public folder
    const imageUrl = data.imageUrl.map(img => `${img}`);
    const imageName = data.imageName.map(tes => `${tes}`);
    const imageTitle = data.imageTitle.map(til => `${til}`);
    const imageDescription = data.imageDescription.map(tes => `${tes}`);

    res.json({
      title: data.title,
      imageUrl: imageUrl,
      imageName: imageName,
      imageTitle: imageTitle,
      imageDescription: imageDescription,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


dashboardRouter.post("/dashboard", multerConfig, async(req,res)=>{
        try {
            const {title,imageName,imageTitle,imageDescription}=req.body;   

             if (!req.files || req.files.length === 0) {
            return res.status(400).send("No images uploaded.");
        }                         
             const imagePaths = req.files.map(file => file.path);
             const dashboard = new Dashboard({title,imageUrl: imagePaths,imageName,imageTitle,imageDescription})    
      await dashboard.save();
      res.send("dashboard added sucessfully save")            
         res.status(201).send("Dashboard added successfully.");
    } catch (err) {
        res.status(500).send("ERROR: " + err.message);
    }
    })


    module.exports = dashboardRouter;