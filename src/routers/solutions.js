const express = require('express');

const solutionsRouter= express.Router();

const Solution = require('../models/solutions')

const multerConfig= require("../utils/multerConfig")


 solutionsRouter.post("/construction/solutions", multerConfig, async(req,res)=>{
        
        try {
             const {name,description,title}=req.body;   
                         
             const imagePaths = req.files.map(file => file.path);

            //  if(!imagePaths){
            //     res.status(400).send({message: "please upload Image !!"})
            //  }else{
            //     res.status(200).send({message: "Image Upload successfully"})
            //  }

             const solutions = new Solution({name,description,title,imageUrl: imagePaths})
       

      await solutions.save();
      res.send("solutions added sucessfully save")
            
        } catch (err) {
              res.status(400).send("ERROR : " + err.message) 
        }    

    })

    module.exports = solutionsRouter;