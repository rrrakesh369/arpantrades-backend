const mongoose = require('mongoose')


const solutionsSchema = new mongoose.Schema({
    prodType: {
        type: String
    },
    name: {
        type: String
    },
    description: {
        type: String,
    },
    title: {
        type: String
    },
    imageUrl: {
            type: [String],
            default: "https://arpantraders.com/imjages/user-profile.png",             
      },
      imageName: {
        type: [String]
      },
  
},{timestamps:true,})

module.exports = mongoose.model("Solution",solutionsSchema);