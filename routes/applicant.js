// ============================================
// Applicant Routes
// Handle job application submissions with resume upload
// ============================================

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { body, validationResult } = require('express-validator');
const Applicant = require('../models/Applicant');
const { sendEmail } = require('../config/email');

// Configure multer for file uploads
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

// File filter - only allow PDF, DOC, DOCX
const fileFilter = (req, file, cb) => {
    const allowedTypes = /pdf|doc|docx/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype) || 
                     file.mimetype === 'application/msword' ||
                     file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

    if (extname && mimetype) {
        cb(null, true);
    } else {
        cb(new Error('Only PDF, DOC, and DOCX files are allowed!'), false);
    }
};

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    },
    fileFilter: fileFilter
});

// Validation rules
const applicantValidation = [
    body('firstName').trim().notEmpty().withMessage('First name is required'),
    body('lastName').trim().notEmpty().withMessage('Last name is required'),
    body('email').isEmail().withMessage('Please provide a valid email'),
    body('phone').trim().notEmpty().withMessage('Phone number is required'),
    body('position').trim().notEmpty().withMessage('Position is required')
];

// POST /api/applicant - Submit job application with resume
router.post('/', upload.single('resume'), applicantValidation, async (req, res) => {
    try {
        // Check if resume file was uploaded
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: 'Resume file is required'
            });
        }

        // Check validation errors
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            // Delete uploaded file if validation fails
            if (req.file) {
                fs.unlinkSync(req.file.path);
            }
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: errors.array()
            });
        }

        const { firstName, lastName, email, phone, position, coverLetter, experience } = req.body;

        // Save to database
        const applicant = new Applicant({
            firstName,
            lastName,
            email,
            phone,
            position,
            coverLetter: coverLetter || '',
            experience: experience || '',
            resume: {
                filename: req.file.originalname,
                path: req.file.path,
                mimetype: req.file.mimetype,
                size: req.file.size
            }
        });

        await applicant.save();

        // Send confirmation email to applicant
        if (process.env.SMTP_HOST) {
            try {
                await sendEmail(email, 'applicantConfirmation', {
                    firstName,
                    lastName,
                    position,
                    submittedAt: applicant.submittedAt
                });
            } catch (emailError) {
                console.error('Failed to send confirmation email:', emailError);
                // Don't fail the request if email fails
            }
        }

        // Send notification email to admin with resume attachment
        if (process.env.SMTP_HOST && process.env.ADMIN_EMAIL) {
            try {
                await sendEmail(
                    process.env.ADMIN_EMAIL,
                    'applicantNotification',
                    {
                        firstName,
                        lastName,
                        email,
                        phone,
                        position,
                        coverLetter: coverLetter || 'Not provided',
                        experience: experience || 'Not provided',
                        resume: {
                            filename: req.file.originalname
                        },
                        submittedAt: applicant.submittedAt
                    },
                    req.file.path
                );
            } catch (emailError) {
                console.error('Failed to send notification email:', emailError);
                // Don't fail the request if email fails
            }
        }

        res.status(201).json({
            success: true,
            message: 'Application submitted successfully! We will review your application and get back to you soon.',
            data: {
                id: applicant._id,
                submittedAt: applicant.submittedAt
            }
        });

    } catch (error) {
        // Delete uploaded file if there's an error
        if (req.file && fs.existsSync(req.file.path)) {
            fs.unlinkSync(req.file.path);
        }

        console.error('Application submission error:', error);
        res.status(500).json({
            success: false,
            message: error.message || 'Failed to submit application. Please try again later.'
        });
    }
});

// GET /api/applicant - Get all applications (admin only - add auth in production)
router.get('/', async (req, res) => {
    try {
        const { status, position, page = 1, limit = 10 } = req.query;
        const query = {};
        
        if (status) query.status = status;
        if (position) query.position = { $regex: position, $options: 'i' };

        const applicants = await Applicant.find(query)
            .sort({ submittedAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .select('-resume.path -__v');

        const total = await Applicant.countDocuments(query);

        res.json({
            success: true,
            data: applicants,
            pagination: {
                page: parseInt(page),
                limit: parseInt(limit),
                total,
                pages: Math.ceil(total / limit)
            }
        });
    } catch (error) {
        console.error('Error fetching applicants:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch applications'
        });
    }
});

// GET /api/applicant/:id - Get single application
router.get('/:id', async (req, res) => {
    try {
        const applicant = await Applicant.findById(req.params.id)
            .select('-resume.path -__v');
        
        if (!applicant) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        res.json({
            success: true,
            data: applicant
        });
    } catch (error) {
        console.error('Error fetching application:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch application'
        });
    }
});

// GET /api/applicant/:id/resume - Download resume file
router.get('/:id/resume', async (req, res) => {
    try {
        const applicant = await Applicant.findById(req.params.id);
        
        if (!applicant) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        if (!applicant.resume || !fs.existsSync(applicant.resume.path)) {
            return res.status(404).json({
                success: false,
                message: 'Resume file not found'
            });
        }

        res.download(applicant.resume.path, applicant.resume.filename, (err) => {
            if (err) {
                console.error('Error downloading resume:', err);
                res.status(500).json({
                    success: false,
                    message: 'Failed to download resume'
                });
            }
        });
    } catch (error) {
        console.error('Error fetching resume:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch resume'
        });
    }
});

// PATCH /api/applicant/:id/status - Update application status
router.patch('/:id/status', async (req, res) => {
    try {
        const { status, notes } = req.body;
        
        if (!['pending', 'reviewed', 'shortlisted', 'rejected'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status'
            });
        }

        const applicant = await Applicant.findByIdAndUpdate(
            req.params.id,
            { status, notes },
            { new: true, runValidators: true }
        );

        if (!applicant) {
            return res.status(404).json({
                success: false,
                message: 'Application not found'
            });
        }

        res.json({
            success: true,
            message: 'Status updated successfully',
            data: applicant
        });
    } catch (error) {
        console.error('Error updating application status:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update status'
        });
    }
});

module.exports = router;

