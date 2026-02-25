const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const connectDB = require('./config/db')
const { connectCloudinary } = require('./config/cloudinary')
const errorHandler = require('./middleware/errorHandler.middleware')

// Load env vars
dotenv.config()

// Connect to database
connectDB()

// Connect to Cloudinary
connectCloudinary()

const app = express()

// Security middleware
app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // Limit each IP to 100 requests per `window` (here, per 15 minutes)
    standardHeaders: true,
    legacyHeaders: false,
})
app.use('/api', limiter)

// Body parser
app.use(express.json({ limit: '10mb' }))
app.use(express.urlencoded({ extended: true }))

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'))
}

// Mount routes
app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/projects', require('./routes/project.routes'))
app.use('/api/reviews', require('./routes/review.routes'))
app.use('/api/blog', require('./routes/blog.routes'))
app.use('/api/contact', require('./routes/contact.routes'))
app.use('/api/career', require('./routes/career.routes'))
app.use('/api/admin', require('./routes/admin.routes'))
app.use('/api/settings', require('./routes/settings.routes'))

// Error handling middleware
app.use(errorHandler)

const PORT = process.env.PORT || 5000

const server = app.listen(PORT, () => console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`))

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`)
    // Close server & exit process
    server.close(() => process.exit(1))
})
