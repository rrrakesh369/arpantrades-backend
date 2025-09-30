const express= require("express");
const connectDB=require("./config/database")
const User= require('./models/user')
const {validateSignUpData} = require("./utils/validation")
const bcrypt = require("bcrypt")
const cookieParser= require("cookie-parser")
const jwt = require("jsonwebtoken")
const {userAuth}=require("./middlewares/auth")
const cors = require("cors");
const Solution = require('./models/solutions')
const multerConfig= require("./utils/multerConfig")
const multer = require('multer');
const path = require('path');
const fs = require('fs');


const app= express();


app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());


app.post("/signup", async (req,res)=>{

try {
    //validate the data
    validateSignUpData(req)

    const {firstName,lastName,emailId,password}=req.body;

    // encript the password
    const passwordHash= await bcrypt.hash(password,10)
    // console.log(passwordHash)
   
    const user = new User({
        firstName,
        lastName,
        emailId,
        password: passwordHash
    })
  
         await user.save();
    res.send("User added sucessfully save")
        
    } catch (err) {
        res.status(400).send("ERROR: "+ err.message)
    }
   
})


// Get user by email
app.get("/user", async (req,res)=>{
    const userEmail=req.body.emailId;

    try {
            const users= await User.findOne({emailId: userEmail});
            if(!users){
                res.status(404).send("User not found")
            }else{
                res.send(users);
            }

        // const users= await User.find({emailId: userEmail});
        // if(users.length===0){
        //     res.status(404).send("user not found")
        // }else{
        //     res.send(users);
        // }
        
    } catch (err) {
        res.status(404).send("something went wrong")
        
    }
})

//feed API get all data from users from database

app.get("/feed", async (req,res)=>{
    try {
        const users= await User.find({});
        res.send(users);
        
    } catch (err) {
        err.status(400).send("Some thing went wrong")
    }
})

// delete user
app.delete("/user" , async (req,res)=>{
    const userId=req.body.userId;

    try {
        const user= await User.findByIdAndDelete(userId);

        res.send("User deleted Sucessfully")
        
    }catch (err) {
        err.status(400).send("Some thing went wrong")
    }
})


//update User
app.patch("/user/:userId", async (req,res)=>{
    const userId=req.params?.userId;
    const data= req.body;

   try {
    const ALLOWED_UPDATES=["photoUrl","gender","age","skills","lastName", "firstName"];

    const isUpdateAllowed = Object.keys(data).every((k) =>
        ALLOWED_UPDATES.includes(k)
    );

    if(!isUpdateAllowed) {
        throw new Error("Update Not Allowed")
    }

    if(data?.skills.length>10){
        throw new Error("Skills cannot be more then 10 ")
    }

    const user= await User.findByIdAndUpdate({_id: userId}, data ,{
            returnDocument: "after",
            runValidators: true,
        });
        console.log(user)
        // res.send("User Update Successfull")
        
    } catch (err) {
        res.status(400).send("Update Failed: " + err.message)
        
    }
})

// login user

app.post("/login", async (req,res)=>{
    try {
        const {emailId, password} = req.body;
        const user = await User.findOne({emailId: emailId})
        
        if(!user){
            throw new Error("Invalid Credentials")
        }
        const isPasswordValid = await user.validatePassword(password);

        if(isPasswordValid){
            // Create JWT Token
           const token= await user.getJWT();
        //    console.log(token)

            // Add the token to cookies and send to response back to the user
            res.cookie("token", token, {
                expires: new Date(Date.now() + 8 * 3600000),
            });

            res.send(user)
        }else{
            throw new Error("Invalid Credentials")
        }
    } catch (err) {
        res.status(400).send("ERROR : "+ err.message)
    }
})

    app.get("/profile", userAuth, async (req,res)=>{

        try {
        const user= req.user;
        res.send(user)
                   
        } catch (err) {
            res.status(400).send("ERROR : " + err.message)            
        }       
    })


// Multer setup for image uploads
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, './public/images/uploads/');
//   },
//   filename: function (req, file, cb) {
//     const uniqueName = Date.now() + '-' + file.originalname;
//     cb(null, uniqueName);
//   }
// });
// const upload = multer({ storage });




// // Ensure uploads dir exists
// const UPLOADS_DIR = path.join(__dirname, 'uploads');
// if (!fs.existsSync(UPLOADS_DIR)) fs.mkdirSync(UPLOADS_DIR);


// // Serve static files from uploads so images are accessible
// app.use('/uploads', express.static(UPLOADS_DIR));


// // Multer disk storage configuration
// const storage = multer.diskStorage({
// destination: function (req, file, cb) {
// cb(null, UPLOADS_DIR);
// },
// filename: function (req, file, cb) {
// // unique filename: timestamp-originalname
// const uniqueName = `${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(file.originalname)}`;
// cb(null, uniqueName);
// }
// });


// const upload = multer({
// storage,
// limits: { fileSize: 10 * 1024 * 1024 }, // 10 MB per file
// fileFilter: (req, file, cb) => {
// // accept images only
// const allowed = /jpeg|jpg|png|gif/;
// const ext = allowed.test(path.extname(file.originalname).toLowerCase());
// const mime = allowed.test(file.mimetype);
// if (ext && mime) return cb(null, true);
// cb(new Error('Only image files are allowed (jpeg, jpg, png, gif)'));
// }
// });


    // app.post("/construction/solutions", upload.array('images, 5'), async (req,res)=>{
    //     try {
    //          const { name, title, description } = req.body;
    //         const imagePaths = req.files.map(file => file.path);

    //      if(!imagePaths){
    //             res.status(400).send({message: "please upload Image !!"})
    //          }else{
    //             res.status(200).send({message: "Image Upload successfully"})
    //          }

    //          const solutions = new Solution({name,description,title,imageUrl: imagePaths})
       

    //         await solutions.save();
    //         res.send("solutions added sucessfully save")
                    
    //     } catch (err) {
    //           res.status(400).send("ERROR : " + err.message) 
    //     }    
            
        
    // })
    

     

    app.post("/construction/solutions", multerConfig, async(req,res)=>{
        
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

//     app.post('/construction/solutions', upload.array('images', 10), async (req, res) => {
// try {
// const { name, title, description } = req.body;
// if (!name) return res.status(400).json({ error: 'Name is required' });


// // Build image URLs relative to server
// const host = req.get('host');
// const protocol = req.protocol;
// const files = req.files || [];
// const images = files.map(f => `${protocol}://${host}/uploads/${f.filename}`);


// const prop = new Solution({ name, title, description, images });
// await prop.save();


// res.status(201).json({ message: 'Property created', property: prop });
// } catch (err) {
// console.error(err);
// res.status(500).json({ error: err.message });
// }
// });




connectDB().then(()=>{
    console.log("Database connection stablish...")
    app.listen(3000,()=>{
    console.log("server is listening of port 3000")
});
}).catch(err=>{
    console.log("Database cannot be connected!!!")
})


// const {adminAuth}= require("./middlewares/auth")

// app.use("/admin",adminAuth);

// app.get("/admin/getall",(req,res)=>{
//     res.send({firstname:"rakesh", lastname:"kumar", email:"rakesh@gmail.com"})
// })

// app.get("/admin/deleteUser",(req,res)=>{
//     res.send("user deleted")
// })


// app.get("/user",(req,res)=>{
//     res.send("Post call")
// })


// app.delete("/user",(req,res)=>{
//     res.send("Delete call")
// })

// // app.use("/hello",(req,res)=>{
// //     res.send("hello for server")
// // })

// // app.use("/test",(req,res)=>{
// //     res.send("test for server")
// // })


// // app.use("/",(req,res)=>{
// //     res.send("Home page")
// // })




