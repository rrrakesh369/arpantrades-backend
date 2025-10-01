const mongoose = require('mongoose')


const dashboardSchema = new mongoose.Schema({    
    title: {
        type: String
    },
    imageUrl: {
            type: [String],
            default: "https://arpantraders.com/imjages/user-profile.png",             
      },
  
},{timestamps:true,})

module.exports = mongoose.model("Dashboard",dashboardSchema);
