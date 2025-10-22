const mongoose= require("mongoose")

const connectDB= async () =>{
    // await mongoose.connect("mongodb+srv://arpantraders:gXle79sJgZT3oc4B@arpantraders.eccioe7.mongodb.net/?retryWrites=true&w=majority&appName=arpantraders/arpantrd");
  // await mongoose.connect("mongodb+srv://arpantraders:3tuYOYzEeuyhdSsv@arpantraders.eccioe7.mongodb.net/arpantrader")
//  await mongoose.connect("mongodb+srv://arpantraders:krpAGOZGct7HwN01@arpantraders.eccioe7.mongodb.net/arpantrader")

// await mongoose.connect("mongodb+srv://arpantraders:3BkNJwHXbtgmfRch@arpantraders.eccioe7.mongodb.net/?retryWrites=true&w=majority&appName=arpantraders")
await mongoose.connect("mongodb+srv://arpantraders:8aqQrx5nsplnRcU0@arpantraders.eccioe7.mongodb.net/arpantrader");
}

module.exports=connectDB;




