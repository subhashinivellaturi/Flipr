import express from 'express';
import { body } from 'express-validator';
import * as projectController from '../controllers/projectController.js';
import uploadMiddleware from '../middleware/upload.js';

const router = express.Router();

// Validation middleware
const projectValidation = [
  body('name').trim().notEmpty().withMessage('Project name is required').isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('description').trim().notEmpty().withMessage('Description is required').isLength({ max: 500 }).withMessage('Description cannot exceed 500 characters')
];

// Project routes
router.post('/projects', uploadMiddleware.single('image'), projectValidation, projectController.createProject);
router.get('/projects', projectController.getProjects);
router.get('/projects/:id', projectController.getProjectById);
router.put('/projects/:id', uploadMiddleware.single('image'), projectValidation, projectController.updateProject);
router.delete('/projects/:id', projectController.deleteProject);

export default router;
