const { body, validationResult } = require('express-validator')

const validateRegistration = [
  body('studentName')
    .notEmpty().withMessage('Name is required')
    .trim()
    .isLength({ min: 3, max: 50 }).withMessage('Name must be 3-50 characters'),

  body('studentEmail')
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Invalid email format')
    .normalizeEmail(),

  body('enrollmentNumber')
    .notEmpty().withMessage('Enrollment number is required')
    .trim(),

  body('mobileNumber')
    .notEmpty().withMessage('Mobile number is required')
    .isMobilePhone().withMessage('Invalid mobile number'),

  body('eventId')
    .notEmpty().withMessage('Event ID is required')
    .isMongoId().withMessage('Invalid event ID format'),
]

module.exports = { validateRegistration }