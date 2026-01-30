import express from 'express';
import { body } from 'express-validator';
import * as clientController from '../controllers/clientController.js';
import uploadMiddleware from '../middleware/upload.js';

const router = express.Router();

// Validation middleware
const clientValidation = [
  body('name').trim().notEmpty().withMessage('Client name is required').isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 300 }).withMessage('Description cannot exceed 300 characters'),
  body('designation').trim().notEmpty().withMessage('Designation is required').isLength({ max: 100 }).withMessage('Designation cannot exceed 100 characters')
];

// Client routes
router.post('/clients', uploadMiddleware.single('image'), clientValidation, clientController.createClient);
router.get('/clients', clientController.getClients);
router.get('/clients/:id', clientController.getClientById);
router.put('/clients/:id', uploadMiddleware.single('image'), clientValidation, clientController.updateClient);
router.delete('/clients/:id', clientController.deleteClient);

export default router;
