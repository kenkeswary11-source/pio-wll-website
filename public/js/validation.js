// ============================================
// Form Validation Utilities
// Client-side validation for forms
// ============================================

// Validation functions
const validators = {
    name: (value) => {
        if (!value || value.trim().length < 2) {
            return 'Name must be at least 2 characters long';
        }
        if (value.trim().length > 100) {
            return 'Name must be less than 100 characters';
        }
        if (!/^[a-zA-Z\s'-]+$/.test(value.trim())) {
            return 'Name can only contain letters, spaces, hyphens, and apostrophes';
        }
        return null;
    },

    email: (value) => {
        if (!value) {
            return 'Email is required';
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            return 'Please enter a valid email address';
        }
        return null;
    },

    phone: (value) => {
        if (value && value.trim()) {
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(value)) {
                return 'Please enter a valid phone number';
            }
            if (value.replace(/\D/g, '').length < 8) {
                return 'Phone number must be at least 8 digits';
            }
        }
        return null;
    },

    message: (value) => {
        if (!value || value.trim().length < 10) {
            return 'Message must be at least 10 characters long';
        }
        if (value.trim().length > 2000) {
            return 'Message must be less than 2000 characters';
        }
        return null;
    },

    service: (value) => {
        if (!value) {
            return 'Please select a service';
        }
        return null;
    },

    position: (value) => {
        if (!value || value.trim().length < 3) {
            return 'Position must be at least 3 characters long';
        }
        if (value.trim().length > 100) {
            return 'Position must be less than 100 characters';
        }
        return null;
    },

    resume: (file) => {
        if (!file) {
            return 'Resume file is required';
        }
        const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        const allowedExtensions = ['pdf', 'docx'];
        const fileExtension = file.name.split('.').pop().toLowerCase();
        const maxSize = 10 * 1024 * 1024; // 10MB

        if (!allowedTypes.includes(file.type) && !allowedExtensions.includes(fileExtension)) {
            return 'Only PDF and DOCX files are allowed';
        }
        if (file.size > maxSize) {
            return 'File size must be less than 10MB';
        }
        return null;
    }
};

// Validate form field
function validateField(field, validator) {
    const value = field.type === 'file' ? field.files[0] : field.value;
    const error = validator(value);
    
    // Remove existing error
    const existingError = field.parentElement.querySelector('.field-error');
    if (existingError) {
        existingError.remove();
    }
    
    // Remove error class
    field.classList.remove('error');
    
    if (error) {
        // Add error class
        field.classList.add('error');
        
        // Add error message
        const errorEl = document.createElement('span');
        errorEl.className = 'field-error';
        errorEl.textContent = error;
        field.parentElement.appendChild(errorEl);
        
        return false;
    }
    
    return true;
}

// Validate entire form
function validateForm(form, fieldValidators) {
    let isValid = true;
    const fields = Object.keys(fieldValidators);
    
    fields.forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"], #${fieldName}`);
        if (field && fieldValidators[fieldName]) {
            if (!validateField(field, fieldValidators[fieldName])) {
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Real-time validation
function setupRealTimeValidation(form, fieldValidators) {
    Object.keys(fieldValidators).forEach(fieldName => {
        const field = form.querySelector(`[name="${fieldName}"], #${fieldName}`);
        if (field) {
            field.addEventListener('blur', () => {
                validateField(field, fieldValidators[fieldName]);
            });
            
            field.addEventListener('input', () => {
                // Clear error on input
                if (field.classList.contains('error')) {
                    const errorEl = field.parentElement.querySelector('.field-error');
                    if (errorEl) {
                        errorEl.remove();
                    }
                    field.classList.remove('error');
                }
            });
        }
    });
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validators, validateField, validateForm, setupRealTimeValidation };
}

