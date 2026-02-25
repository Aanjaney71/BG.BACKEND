const express = require('express')
const router = express.Router()

const { getProjects, getProjectBySlug, getFeaturedProjects } = require('../controllers/project.controller')
router.get('/', getProjects)
router.get('/featured', getFeaturedProjects)
router.get('/:slug', getProjectBySlug)

module.exports = router
