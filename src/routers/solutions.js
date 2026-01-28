const express = require('express');

const solutionsRouter= express.Router();

const Solution = require('../models/solutions')

const multerConfig= require("../utils/multerConfig")


 solutionsRouter.post("/construction/solutions", multerConfig, async(req,res)=>{
        
        try {
             const {name,description,imageName,prodType,title}=req.body;   
                         
             const imagePaths = req.files.map(file => file.path);

             if(!imagePaths){
                res.status(400).send({message: "please upload Image !!"})
             }else{
                res.status(200).send({message: "Image Upload successfully"})
             }

             const solutions = new Solution({name,description,imageName,prodType,title,imageUrl: imagePaths})
       

      await solutions.save();
      res.send("solutions added sucessfully save")
            
        } catch (err) {
              res.status(400).send("ERROR : " + err.message) 
        }    

    })

    
    solutionsRouter.get("/construction/solutions/:id", async (req, res) => {
      try {
          const { id } = req.params;

            const item = await Solution.findById(id);

            if (!item) {
               return res.status(404).json({ message: 'Item not found' });
            }
            const imageUrl = item.imageUrl.map(img => `${img}`);
            const imageName = item.imageName.map(tes => `${tes}`);

             res.json({
               id : item.id,
               name: item.name,
               title: item.title,
               description: item.description,
               imageUrl: imageUrl,
               imageName: imageName
             });
            } catch (err) {
              console.error('Error fetching item by ID:', err);
             res.status(500).json({ message: 'Server error' });
            }
               
             });

    solutionsRouter.get("/construction/solutions", async (req, res) => {
       try {
    const solutions = await Solution.find();

    if (!solutions || solutions.length === 0) {
      return res.status(404).json({ message: "No solutions found" });
    }

    res.json(solutions);
  } catch (err) {
    console.error("Error fetching all solutions:", err);
    res.status(500).json({ message: "Server error" });
  }
});

solutionsRouter.get("/construction/solutions/type/:prodType", async (req, res) => {
  try {
    const { prodType } = req.params;
    const solutions = await Solution.find({ prodType });

    if (!solutions.length) {
      return res.status(404).json({ message: "No matching product type found" });
    }

    res.json(solutions);
  } catch (err) {
    console.error("Error filtering by product type:", err);
    res.status(500).json({ message: "Server error" });
  }
});


    module.exports = solutionsRouter;