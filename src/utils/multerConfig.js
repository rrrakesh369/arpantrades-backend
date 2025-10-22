const multer =require('multer')
const path = require('path')
const crypto= require('crypto')

  
    const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './public/images/upload')
  },
//   filename: function (req, file, cb) {
//     crypto.randomBytes(12, function (err, name){
//       const fu=   name.toString('hex')+path.extname(file.originalname)
//       cb(null, fu)
//     }) 
//  }
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
})

// File filter (optional)
const fileFilter = (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png/;
    const extName = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimeType = allowedTypes.test(file.mimetype);

    if (extName && mimeType) {
        return cb(null, true);
    }
    cb(new Error('Only images (jpeg, jpg, png) are allowed.'));
};

const uploadImg = multer({ storage,fileFilter }).array("images",6);

module.exports= uploadImg