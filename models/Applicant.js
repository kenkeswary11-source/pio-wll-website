// ============================================
// Applicant Model
// MongoDB Schema for Job Applicants
// ============================================

const mongoose = require('mongoose');

const applicantSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: [true, 'First name is required'],
        trim: true
    },
    lastName: {
        type: String,
        required: [true, 'Last name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        trim: true,
        lowercase: true,
        match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email address']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true
    },
    position: {
        type: String,
        required: [true, 'Position applied for is required'],
        trim: true
    },
    resume: {
        filename: {
            type: String,
            required: true
        },
        path: {
            type: String,
            required: true
        },
        mimetype: String,
        size: Number
    },
    coverLetter: {
        type: String,
        trim: true
    },
    experience: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['pending', 'reviewed', 'shortlisted', 'rejected'],
        default: 'pending'
    },
    submittedAt: {
        type: Date,
        default: Date.now
    },
    notes: {
        type: String,
        trim: true
    }
}, {
    timestamps: true
});

// Index for faster queries
applicantSchema.index({ email: 1, submittedAt: -1 });
applicantSchema.index({ status: 1 });

// Virtual for full name
applicantSchema.virtual('fullName').get(function() {
    return `${this.firstName} ${this.lastName}`;
});

// Method to get applicant summary
applicantSchema.methods.toSummary = function() {
    return {
        id: this._id,
        fullName: this.fullName,
        email: this.email,
        phone: this.phone,
        position: this.position,
        status: this.status,
        submittedAt: this.submittedAt
    };
};

module.exports = mongoose.model('Applicant', applicantSchema);

