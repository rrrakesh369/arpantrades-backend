const multer =require('multer')
const path = require('path')
const crypto= require('crypto')

  
    const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images/uploads/')
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(12, function (err, name){
      const fu=   name.toString('hex')+path.extname(file.originalname)
      cb(null, fu)
    }) 
 }
  // filename: function (req, file, cb) {
  //   const uniqueName = Date.now() + '-' + file.originalname;
  //   cb(null, uniqueName);
  // }
})
const uploadImg = multer({ storage }).array("images",6);

module.exports= uploadImg