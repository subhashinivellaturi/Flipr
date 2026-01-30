import ContactForm from '../models/ContactForm.js';
import { validationResult } from 'express-validator';

export const submitContactForm = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { fullName, email, mobileNumber, city } = req.body;

    const contactForm = await ContactForm.create({
      fullName,
      email,
      mobileNumber,
      city
    });

    res.status(201).json({ success: true, message: 'Thank you for reaching out. We will contact you soon!', data: contactForm });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getContactForms = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const forms = await ContactForm.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await ContactForm.countDocuments();
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: forms,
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

export const deleteContactForm = async (req, res) => {
  try {
    const form = await ContactForm.findByIdAndDelete(req.params.id);

    if (!form) {
      return res.status(404).json({ success: false, message: 'Contact form not found' });
    }

    res.status(200).json({ success: true, message: 'Contact form deleted successfully', data: form });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
