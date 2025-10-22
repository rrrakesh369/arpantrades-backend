const express = require('express')

const dashboardRouter= express.Router()

const Dashboard = require('../models/dashboard')
const multerConfig= require("../utils/multerConfig")

 dashboardRouter.post("/dashboard", multerConfig, async(req,res)=>{
        try {
            const {title}=req.body;   

             if (!req.files || req.files.length === 0) {
            return res.status(400).send("No images uploaded.");
        }

                         
             const imagePaths = req.files.map(file => file.path);

             const dashboard = new Dashboard({title,imageUrl: imagePaths})
       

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

    res.json({
      title: data.title,
      imageUrl: imageUrl,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


    module.exports = dashboardRouter;