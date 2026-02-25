const express = require('express')
const router = express.Router()

const { getPosts, getPostBySlug } = require('../controllers/blog.controller')
router.get('/', getPosts)
router.get('/:slug', getPostBySlug)

module.exports = router
