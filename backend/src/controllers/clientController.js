import Client from '../models/Client.js';
import { validationResult } from 'express-validator';
import { processImage, getImageUrl, deleteFile } from '../utils/imageUtils.js';

export const createClient = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description, designation } = req.body;

    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Image is required' });
    }

    // Process image
    const processedFilename = await processImage(req.file.path, 'client');
    const imageUrl = getImageUrl(processedFilename);

    const client = await Client.create({
      name,
      description,
      designation,
      image: processedFilename,
      imageUrl,
      status: 'active'
    });

    res.status(201).json({ success: true, data: client });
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

export const getClients = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;
    const skip = (page - 1) * limit;

    const clients = await Client.find({})
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // Regenerate image URLs
    const clientsWithUrls = clients.map(client => ({
      ...client.toObject(),
      imageUrl: getImageUrl(client.image)
    }));

    const total = await Client.countDocuments({});
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: clientsWithUrls,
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

export const getClientById = async (req, res) => {
  try {
    const client = await Client.findById(req.params.id);
    
    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    res.status(200).json({ success: true, data: client });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateClient = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { name, description, designation } = req.body;
    const updateData = { name, description, designation };

    if (req.file) {
      updateData.image = req.file.path;
      updateData.imagePublicId = req.file.filename;
    }

    const client = await Client.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    res.status(200).json({ success: true, data: client });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteClient = async (req, res) => {
  try {
    const client = await Client.findByIdAndDelete(req.params.id);

    if (!client) {
      return res.status(404).json({ success: false, message: 'Client not found' });
    }

    res.status(200).json({ success: true, message: 'Client deleted successfully', data: client });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
