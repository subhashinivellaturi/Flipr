import express from 'express';
import { body } from 'express-validator';
import * as newsletterController from '../controllers/newsletterController.js';

const router = express.Router();

// Validation middleware
const newsletterValidation = [
  body('email').isEmail().withMessage('Please provide a valid email address').normalizeEmail()
];

// Newsletter routes
router.post('/subscribe', newsletterValidation, newsletterController.subscribeNewsletter);
router.get('/subscribers', newsletterController.getNewsletterSubscribers);
router.delete('/subscribers/:id', newsletterController.deleteSubscriber);

export default router;
