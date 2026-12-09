
const Plan = require('../models/Plan');

// VIEW ACTIVE PLANS
const getAllPlans = async () => {
  return await Plan.find({ isActive: true });
};

// CREATE PLAN
const createPlan = async (data, adminId) => {
  const { planName, description, price, duration } = data;

  if (!planName || !description || price == null || duration == null) {
    throw new Error('All plan fields are required');
  }

  const numericPrice = Number(price);
  const numericDuration = Number(duration);

  if (
    !Number.isFinite(numericPrice) ||
    !Number.isInteger(numericDuration) ||
    numericPrice < 0 ||
    numericDuration < 1
  ) {
    throw new Error('Invalid price or duration');
  }

  return await Plan.create({
    planName,
    description,
    price: numericPrice,
    duration: numericDuration,
    createdBy: adminId
  });
};

// UPDATE PLAN
const updatePlan = async (id, data) => {
  const allowedFields = [
    'planName',
    'description',
    'price',
    'duration',
    'isActive'
  ];

  const updates = {};

  for (const field of allowedFields) {
    if (data[field] !== undefined) {
      updates[field] = data[field];
    }
  }

  if (Object.keys(updates).length === 0) {
    throw new Error('No valid fields provided');
  }

  const plan = await Plan.findByIdAndUpdate(
    id,
    updates,
    {
      new: true,
      runValidators: true
    }
  );

  if (!plan) {
    throw new Error('Plan not found');
  }

  return plan;
};

// DEACTIVATE PLAN
const deactivatePlan = async (id) => {
  const plan = await Plan.findByIdAndUpdate(
    id,
    { isActive: false },
    { new: true }
  );

  if (!plan) {
    throw new Error('Plan not found');
  }

  return plan;
};

module.exports = {
  getAllPlans,
  createPlan,
  updatePlan,
  deactivatePlan
};
