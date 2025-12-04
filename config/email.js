// ============================================
// Email Configuration
// Nodemailer Setup for Sending Emails
// ============================================

const nodemailer = require('nodemailer');

// Create reusable transporter
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
    },
    tls: {
        rejectUnauthorized: false
    }
});

// Verify connection configuration
transporter.verify(function(error, success) {
    if (error) {
        console.log('❌ Email service configuration error:', error);
    } else {
        console.log('✅ Email service is ready to send messages');
    }
});

// Email templates
const emailTemplates = {
    contactConfirmation: (data) => ({
        subject: 'Thank you for contacting PIO W.L.L',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
                    .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #667eea; }
                    .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>PIO W.L.L</h1>
                        <p>Service & Management Consultancy</p>
                    </div>
                    <div class="content">
                        <h2>Thank you for contacting us!</h2>
                        <p>Dear ${data.name},</p>
                        <p>We have received your inquiry and our team will get back to you within 24-48 hours.</p>
                        <div class="info-box">
                            <strong>Your Inquiry Details:</strong><br>
                            Service: ${data.service}<br>
                            Message: ${data.message}
                        </div>
                        <p>If you have any urgent questions, please feel free to contact us directly.</p>
                        <p>Best regards,<br>PIO W.L.L Team</p>
                    </div>
                    <div class="footer">
                        <p>© 2024 PIO W.L.L. All rights reserved.</p>
                        <p>Doha, Qatar</p>
                    </div>
                </div>
            </body>
            </html>
        `
    }),
    
    contactNotification: (data) => ({
        subject: `New Contact Form Submission - ${data.service}`,
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #1a1a2e; color: white; padding: 20px; text-align: center; }
                    .content { background: #f8f9fa; padding: 20px; }
                    .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 5px; }
                    .label { font-weight: bold; color: #667eea; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>New Contact Form Submission</h2>
                    </div>
                    <div class="content">
                        <div class="info-row">
                            <span class="label">Name:</span> ${data.name}
                        </div>
                        <div class="info-row">
                            <span class="label">Email:</span> ${data.email}
                        </div>
                        <div class="info-row">
                            <span class="label">Phone:</span> ${data.phone || 'Not provided'}
                        </div>
                        <div class="info-row">
                            <span class="label">Service:</span> ${data.service}
                        </div>
                        <div class="info-row">
                            <span class="label">Message:</span><br>
                            ${data.message}
                        </div>
                        <p style="margin-top: 20px;">
                            <strong>Submitted:</strong> ${new Date(data.submittedAt).toLocaleString()}
                        </p>
                    </div>
                </div>
            </body>
            </html>
        `
    }),
    
    applicantConfirmation: (data) => ({
        subject: 'Application Received - PIO W.L.L',
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
                    .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
                    .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #667eea; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h1>PIO W.L.L</h1>
                        <p>Service & Management Consultancy</p>
                    </div>
                    <div class="content">
                        <h2>Application Received</h2>
                        <p>Dear ${data.firstName} ${data.lastName},</p>
                        <p>Thank you for your interest in joining PIO W.L.L. We have successfully received your application for the position of <strong>${data.position}</strong>.</p>
                        <div class="info-box">
                            <strong>Application Details:</strong><br>
                            Position: ${data.position}<br>
                            Submitted: ${new Date(data.submittedAt).toLocaleString()}
                        </div>
                        <p>Our HR team will review your application and get back to you within 5-7 business days.</p>
                        <p>Best regards,<br>PIO W.L.L HR Team</p>
                    </div>
                </div>
            </body>
            </html>
        `
    }),
    
    applicantNotification: (data, resumePath) => ({
        subject: `New Job Application - ${data.position}`,
        html: `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                    .header { background: #1a1a2e; color: white; padding: 20px; text-align: center; }
                    .content { background: #f8f9fa; padding: 20px; }
                    .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 5px; }
                    .label { font-weight: bold; color: #667eea; }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="header">
                        <h2>New Job Application</h2>
                    </div>
                    <div class="content">
                        <div class="info-row">
                            <span class="label">Name:</span> ${data.firstName} ${data.lastName}
                        </div>
                        <div class="info-row">
                            <span class="label">Email:</span> ${data.email}
                        </div>
                        <div class="info-row">
                            <span class="label">Phone:</span> ${data.phone}
                        </div>
                        <div class="info-row">
                            <span class="label">Position:</span> ${data.position}
                        </div>
                        ${data.experience ? `<div class="info-row"><span class="label">Experience:</span> ${data.experience}</div>` : ''}
                        ${data.coverLetter ? `<div class="info-row"><span class="label">Cover Letter:</span><br>${data.coverLetter}</div>` : ''}
                        <p style="margin-top: 20px;">
                            <strong>Resume attached</strong><br>
                            <strong>Submitted:</strong> ${new Date(data.submittedAt).toLocaleString()}
                        </p>
                    </div>
                </div>
            </body>
            </html>
        `,
        attachments: resumePath ? [{
            filename: data.resume.filename,
            path: resumePath
        }] : []
    })
};

// Send email function
const sendEmail = async (to, template, data, resumePath = null) => {
    try {
        const emailContent = emailTemplates[template](data);
        
        const mailOptions = {
            from: `"PIO W.L.L" <${process.env.SMTP_USER}>`,
            to: to,
            subject: emailContent.subject,
            html: emailContent.html,
            ...(emailContent.attachments && { attachments: emailContent.attachments })
        };

        const info = await transporter.sendMail(mailOptions);
        console.log('✅ Email sent:', info.messageId);
        return { success: true, messageId: info.messageId };
    } catch (error) {
        console.error('❌ Email sending error:', error);
        throw error;
    }
};

module.exports = {
    transporter,
    sendEmail,
    emailTemplates
};

