const CareerListing = require('../models/CareerListing.model')
const JobApplication = require('../models/JobApplication.model')
const sendEmail = require('../utils/emailTemplates')

exports.getListings = async (req, res, next) => {
    try {
        const listings = await CareerListing.find({ isActive: true }).sort({ createdAt: -1 })
        res.status(200).json({ success: true, data: listings })
    } catch (error) {
        next(error)
    }
}

exports.applyJob = async (req, res, next) => {
    try {
        const { name, email, phone, position, experience, portfolioLink, coverLetter, referralSource } = req.body

        if (!name || !email || !position) {
            return res.status(400).json({ success: false, message: 'Please provide name, email and position' })
        }

        if (!req.file) {
            return res.status(400).json({ success: false, message: 'Please upload a resume (PDF)' })
        }

        const resumeUrl = req.file.path

        const application = await JobApplication.create({
            name, email, phone, position, experience, portfolioLink, coverLetter, referralSource, resumeUrl
        })

        // Email HR
        const adminHtml = `<h3>New Application: ${position}</h3>
      <p>Name: ${name}</p>
      <p>Email: ${email}</p>
      <p>Experience: ${experience}</p>
      <p>Portfolio: ${portfolioLink}</p>
      <p><a href="${resumeUrl}">Download Resume</a></p>
    `
        if (process.env.ADMIN_EMAIL) {
            await sendEmail({
                email: process.env.ADMIN_EMAIL,
                subject: `New Application - ${name} - ${position}`,
                html: adminHtml
            })
        }

        // Email Applicant
        const applicantHtml = `<h3>Application Received</h3>
      <p>Thank you ${name} for applying for the ${position} position.</p>
      <p>We review all applications within 5 business days and will get back to you soon.</p>
    `
        await sendEmail({
            email,
            subject: `Application Received - ${position}`,
            html: applicantHtml
        })

        res.status(201).json({ success: true, message: 'Application submitted successfully' })
    } catch (error) {
        next(error)
    }
}
