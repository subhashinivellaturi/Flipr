import express from 'express';
import { body } from 'express-validator';
import * as contactController from '../controllers/contactController.js';

const router = express.Router();

// Validation middleware
const contactValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('email').isEmail().withMessage('Please provide a valid email address').normalizeEmail(),
  body('mobileNumber').matches(/^[0-9]{10,15}$/).withMessage('Please provide a valid mobile number'),
  body('city').trim().notEmpty().withMessage('City is required').isLength({ max: 100 }).withMessage('City cannot exceed 100 characters')
];

// Contact form routes
router.post('/contact', contactValidation, contactController.submitContactForm);
router.get('/contact', contactController.getContactForms);
router.delete('/contact/:id', contactController.deleteContactForm);

export default router;
