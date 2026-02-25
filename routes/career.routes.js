const express = require('express')
const router = express.Router()

const { getListings, applyJob } = require('../controllers/career.controller')
const { uploadResume } = require('../middleware/upload.middleware')

router.get('/listings', getListings)
router.post('/apply', uploadResume, applyJob)

module.exports = router
