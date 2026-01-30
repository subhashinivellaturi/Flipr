import Project from '../models/Project.js';
import { validationResult } from 'express-validator';
import { processImage, getImageUrl, deleteFile } from '../utils/imageUtils.js';

export const createProject = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description, link, technologies } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image is required' });
    }

    // Process image
    const processedFilename = await processImage(req.file.path, 'project');
    const imageUrl = getImageUrl(processedFilename);

    const project = await Project.create({
      name,
      description,
      link: link || '',
      technologies: technologies ? technologies.split(',').map(t => t.trim()) : [],
      image: processedFilename,
      imageUrl,
      status: 'active'
    });

    res.status(201).json({ success: true, data: project });
  } catch (error) {
    // Clean up uploaded file if error occurs
    if (req.file) {
      try {
        await deleteFile(req.file.filename);
      } catch (e) {
        console.error('Error cleaning up file:', e);
      }
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProjects = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const projects = await Project.find({})
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // Regenerate image URLs
    const projectsWithUrls = projects.map(project => ({
      ...project.toObject(),
      imageUrl: getImageUrl(project.image)
    }));

    const total = await Project.countDocuments({});
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: projectsWithUrls,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems: total,
        itemsPerPage: limit
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description } = req.body;
    const updateData = { name, description };

    if (req.file) {
      updateData.image = req.file.path;
      updateData.imagePublicId = req.file.filename;
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.status(200).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found' });
    }

    res.status(200).json({ success: true, message: 'Project deleted successfully', data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
