import Newsletter from '../models/Newsletter.js';
import { validationResult } from 'express-validator';

export const subscribeNewsletter = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { email } = req.body;

    try {
      const newsletter = await Newsletter.create({ email });
      res.status(201).json({ success: true, message: 'Subscribed to newsletter successfully!', data: newsletter });
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ success: false, message: 'Email already subscribed' });
      }
      throw error;
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getNewsletterSubscribers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const subscribers = await Newsletter.find()
      .skip(skip)
      .limit(limit)
      .sort({ subscribedAt: -1 });

    const total = await Newsletter.countDocuments();
    const totalPages = Math.ceil(total / limit);

    res.status(200).json({
      success: true,
      data: subscribers,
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

export const deleteSubscriber = async (req, res) => {
  try {
    const subscriber = await Newsletter.findByIdAndDelete(req.params.id);

    if (!subscriber) {
      return res.status(404).json({ success: false, message: 'Subscriber not found' });
    }

    res.status(200).json({ success: true, message: 'Subscriber deleted successfully', data: subscriber });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
