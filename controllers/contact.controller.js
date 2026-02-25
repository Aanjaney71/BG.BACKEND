const ContactLead = require('../models/ContactLead.model')
const sendEmail = require('../utils/emailTemplates')

exports.submitContact = async (req, res, next) => {
    try {
        const { name, email, phone, projectType, location, budget, timeline, description, referralSource } = req.body

        if (!name || !email || !phone) {
            return res.status(400).json({ success: false, message: 'Please provide name, email and phone' })
        }

        const lead = await ContactLead.create(req.body)

        // Architect Alert Email
        const adminHtml = `<h3>New Lead: ${name}</h3>
      <p>Type: ${projectType}</p>
      <p>Email: ${email}</p>
      <p>Phone: ${phone}</p>
      <p>Budget: ${budget}</p>
      <p>Details: ${description}</p>
    `
        if (process.env.ADMIN_EMAIL) {
            await sendEmail({
                email: process.env.ADMIN_EMAIL,
                subject: `New Lead - ${name} - ${projectType || 'General'}`,
                html: adminHtml
            })
        }

        // Client Thank You
        const clientHtml = `<h3>Thank you for reaching out, ${name}!</h3>
      <p>We received your inquiry regarding ${projectType || 'your project'}. Our team will review your requirements and get back to you within 24 hours.</p>
    `
        await sendEmail({
            email,
            subject: `Inquiry Received - Architect Studio`,
            html: clientHtml
        })

        res.status(201).json({ success: true, message: 'Message sent successfully' })
    } catch (error) {
        next(error)
    }
}
