const mongoose= require("mongoose")

const connectDB= async () =>{
    // await mongoose.connect("mongodb+srv://arpantraders:gXle79sJgZT3oc4B@arpantraders.eccioe7.mongodb.net/?retryWrites=true&w=majority&appName=arpantraders/arpantrd");
  await mongoose.connect("mongodb+srv://arpantraders:fBLzCjQeWgrlo2uv@arpantraders.eccioe7.mongodb.net/arpantrader")
}

module.exports=connectDB;







