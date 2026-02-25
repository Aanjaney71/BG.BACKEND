const multer = require('multer')
const { CloudinaryStorage } = require('multer-storage-cloudinary')
const { cloudinary } = require('../config/cloudinary')

const cloudinaryStorage = new CloudinaryStorage({
    cloudinary: cloudinary,
    params: {
        folder: 'architect-portfolio',
        allowed_formats: ['jpg', 'jpeg', 'png', 'webp', 'pdf'],
        transformation: [{ quality: 'auto', fetch_format: 'auto' }]
    }
})

const upload = multer({
    storage: cloudinaryStorage,
    limits: { fileSize: 10 * 1024 * 1024 } // 10MB
})

exports.uploadProjectImages = upload.array('images', 20)
exports.uploadSingleImage = upload.single('image')
exports.uploadResume = upload.single('resume')
exports.uploadClientPhoto = upload.single('photo')
