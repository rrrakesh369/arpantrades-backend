const express= require("express");
const connectDB=require("./config/database")
const cookieParser= require("cookie-parser")

const cors = require("cors");

const app= express();

const path = require('path');

// Serve static files from 'public' folder
app.use('/images', express.static(path.join(__dirname, '/images/upload')));
app.use(express.static('public'));

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());
app.use(express.json());

const authRouter = require("./routers/auth")
const profileRoutes = require("./routers/profiles")
const userRouter = require("./routers/user")
const solutionsRouter = require('./routers/solutions');
const dashboardRouter =require("./routers/dashboard")

app.use("/",authRouter);
app.use("/",profileRoutes);
app.use("/",userRouter);
app.use("/",solutionsRouter);
app.use("/",dashboardRouter);





connectDB().then(()=>{
    console.log("Database connection stablish...")
    app.listen(3000,()=>{
    console.log("server is listening of port 3000")
});
}).catch(err=>{
    console.log("Database cannot be connected!!!")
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




