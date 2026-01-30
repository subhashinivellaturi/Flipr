const Subscription = require('../models/Subscription');

// Create subscription
exports.subscribe = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: 'Email is required' });
    }

    // Check if already subscribed
    const existing = await Subscription.findOne({ email });
    if (existing && existing.status === 'active') {
      return res.status(400).json({ message: 'Already subscribed' });
    }

    const subscription = new Subscription({
      email: email.toLowerCase()
    });

    const savedSubscription = await subscription.save();
    res.status(201).json(savedSubscription);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: 'This email is already subscribed' });
    }
    res.status(400).json({ message: error.message });
  }
};

// Get all subscriptions
exports.getSubscriptions = async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = req.query.limit || 50;
    const skip = (page - 1) * limit;

    const subscriptions = await Subscription.find({ status: 'active' })
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Subscription.countDocuments({ status: 'active' });

    res.status(200).json({
      data: subscriptions,
      pagination: {
        total,
        page: parseInt(page),
        pages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Unsubscribe
exports.unsubscribe = async (req, res) => {
  try {
    const { email } = req.body;

    const subscription = await Subscription.findOneAndUpdate(
      { email: email.toLowerCase() },
      { status: 'unsubscribed' },
      { new: true }
    );

    if (!subscription) {
      return res.status(404).json({ message: 'Email not found' });
    }

    res.status(200).json(subscription);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete subscription
exports.deleteSubscription = async (req, res) => {
  try {
    const subscription = await Subscription.findByIdAndDelete(req.params.id);
    if (!subscription) {
      return res.status(404).json({ message: 'Subscription not found' });
    }
    res.status(200).json({ message: 'Subscription deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
