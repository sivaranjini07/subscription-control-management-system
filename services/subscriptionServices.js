
const mongoose = require('mongoose');

const Subscription = require('../models/Subscription');
const Plan = require('../models/Plan');

// CREATE SUBSCRIPTION
const createSubscription = async (userId, planId) => {
  if (!mongoose.isValidObjectId(planId)) {
    throw new Error('Invalid plan ID');
  }

  const plan = await Plan.findOne({
    _id: planId,
    isActive: true
  });

  if (!plan) {
    throw new Error('Active plan not found');
  }

  const now = new Date();

  // Find existing active subscription
  const existing = await Subscription.findOne({
    userId,
    status: 'ACTIVE'
  });

  if (existing) {
    if (existing.endDate > now) {
      throw new Error('You already have an active subscription');
    }

    existing.status = 'EXPIRED';
    await existing.save();
  }

  // Calculate expiry date
  const endDate = new Date(now);
  endDate.setDate(endDate.getDate() + plan.duration);

  const subscription = await Subscription.create({
    userId,
    planId: plan._id,
    startDate: now,
    endDate,
    status: 'ACTIVE'
  });

  return subscription;
};

// VIEW USER SUBSCRIPTIONS
const getUserSubscriptions = async (userId) => {
  return await Subscription.find({ userId })
    .populate('planId', 'planName description price duration')
    .sort({ createdAt: -1 });
};

// CANCEL SUBSCRIPTION
const cancelSubscription = async (subscriptionId, userId) => {
  if (!mongoose.isValidObjectId(subscriptionId)) {
    throw new Error('Invalid subscription ID');
  }

  const subscription = await Subscription.findOne({
    _id: subscriptionId,
    userId,
    status: 'ACTIVE'
  });

  if (!subscription) {
    throw new Error('Active subscription not found');
  }

  subscription.status = 'CANCELLED';
  await subscription.save();

  return subscription;
};

// ADMIN VIEW ALL SUBSCRIPTIONS
const getAllSubscriptions = async () => {
  return await Subscription.find()
    .populate('userId', 'name email')
    .populate('planId', 'planName price duration')
    .sort({ createdAt: -1 });
};

module.exports = {
  createSubscription,
  getUserSubscriptions,
  cancelSubscription,
  getAllSubscriptions
};
