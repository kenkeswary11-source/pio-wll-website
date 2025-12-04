// ============================================
// Resume Upload Route
// POST /send-resume - Upload resume and send via email
// ============================================

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const nodemailer = require('nodemailer');
const Applicant = require('../models/Applicant');

// Configure multer for file uploads (PDF/DOCX only)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = path.join(__dirname, '../uploads/resumes');
        // Create directory if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Generate unique filename: timestamp-originalname
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        const ext = path.extname(file.originalname);
        const name = path.basename(file.originalname, ext);
        cb(null, `${name}-${uniqueSuffix}${ext}`);
    }
});

// File filter - only allow PDF and DOCX
const fileFilter = (req, file, cb) => {
    const allowedTypes = /pdf|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = file.mimetype === 'application/pdf' ||
                     file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF and DOCX files are allowed!'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 10 * 1024 * 1024 // 10MB limit
    },
    fileFilter: fileFilter
});

// Configure Nodemailer transporter
const createTransporter = () => {
    return nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        },
        tls: {
            rejectUnauthorized: false
        }
    });
};

// POST /send-resume - Upload resume and send to Theeban@outlook.de
router.post('/send-resume', upload.single('resume'), async (req, res) => {
    try {
        // Validate required fields
        const { name, email, position } = req.body;

        if (!name || !email || !position) {
            // Delete uploaded file if validation fails
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }
            return res.status(400).json({
                success: false,
                message: 'Name, email, and position are required'
            });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }
            return res.status(400).json({
                success: false,
                message: 'Please provide a valid email address'
            });
        }

        // Check if resume file was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Resume file (PDF or DOCX) is required'
            });
        }

        // Save applicant data to MongoDB
        const applicant = new Applicant({
            firstName: name.split(' ')[0] || name,
            lastName: name.split(' ').slice(1).join(' ') || '',
            email: email,
            phone: req.body.phone || '',
            position: position,
            resume: {
                filename: req.file.originalname,
                path: req.file.path,
                mimetype: req.file.mimetype,
                size: req.file.size
            },
            coverLetter: req.body.coverLetter || '',
            experience: req.body.experience || ''
        });

        await applicant.save();

        // Send resume to Theeban@outlook.de using Nodemailer
        const transporter = createTransporter();
        
        const mailOptions = {
            from: `"PIO W.L.L Resume Submission" <${process.env.SMTP_USER}>`,
            to: 'Theeban@outlook.de',
            subject: `New Resume Submission - ${position}`,
            html: `
                <!DOCTYPE html>
                <html>
                <head>
                    <style>
                        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
                        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
                        .header { background: #1a1a2e; color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
                        .content { background: #f8f9fa; padding: 20px; border-radius: 0 0 10px 10px; }
                        .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 5px; }
                        .label { font-weight: bold; color: #667eea; }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h2>New Resume Submission</h2>
                        </div>
                        <div class="content">
                            <div class="info-row">
                                <span class="label">Name:</span> ${name}
                            </div>
                            <div class="info-row">
                                <span class="label">Email:</span> ${email}
                            </div>
                            <div class="info-row">
                                <span class="label">Phone:</span> ${req.body.phone || 'Not provided'}
                            </div>
                            <div class="info-row">
                                <span class="label">Position Applied For:</span> ${position}
                            </div>
                            ${req.body.coverLetter ? `<div class="info-row"><span class="label">Cover Letter:</span><br>${req.body.coverLetter}</div>` : ''}
                            ${req.body.experience ? `<div class="info-row"><span class="label">Experience:</span><br>${req.body.experience}</div>` : ''}
                            <p style="margin-top: 20px;">
                                <strong>Resume attached below</strong><br>
                                <strong>Submitted:</strong> ${new Date().toLocaleString()}
                            </p>
                        </div>
                    </div>
                </body>
                </html>
            `,
            attachments: [{
                filename: req.file.originalname,
                path: req.file.path
            }]
        };

        await transporter.sendMail(mailOptions);

        console.log(`✅ Resume sent to Theeban@outlook.de for position: ${position}`);

        res.status(200).json({
            success: true,
            message: 'Resume submitted successfully and sent to HR team',
            data: {
                applicantId: applicant._id,
                submittedAt: applicant.submittedAt
            }
        });

    } catch (error) {
        // Delete uploaded file if there's an error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        console.error('Resume upload error:', error);

        // Handle specific error types
        if (error.code === 'LIMIT_FILE_SIZE') {
            return res.status(400).json({
                success: false,
                message: 'File size exceeds the maximum limit of 10MB'
            });
        }

        if (error.message.includes('Only PDF and DOCX')) {
            return res.status(400).json({
                success: false,
                message: error.message
            });
        }

        res.status(500).json({
            success: false,
            message: error.message || 'Failed to submit resume. Please try again later.'
        });
    }
});

module.exports = router;

