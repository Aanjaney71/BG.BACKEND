const express = require('express')
const router = express.Router()

const { getStats } = require('../controllers/admin.controller')
const { protect, adminOnly } = require('../middleware/auth.middleware')

// All admin routes must be protected and admin only
router.use(protect, adminOnly)

router.get('/stats', getStats)

// A full admin implementation would also include:
// router.get('/projects', getAllProjectsAdmin)
// router.post('/projects', uploadProjectImages, createProjectAdmin)
// ... and so on for reviews, leads, blog, applications, listings...

module.exports = router
