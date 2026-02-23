const { Store, Rating, User } = require('../models');

const listStores = async (req, res) => {
  const { name, address } = req.query;
  const where = {};
  if (name) where.name = name;
  if (address) where.address = address;
  // include average rating computed via association
  const stores = await Store.findAll({ where, include: [{ model: Rating }] });
  const data = stores.map(s => ({
    id: s.id,
    name: s.name,
    email: s.email,
    address: s.address,
    averageRating: s.Ratings.length ? (s.Ratings.reduce((a,b)=>a+b.score,0)/s.Ratings.length) : null
  }));
  res.json(data);
};

const createStore = async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await Store.create({ name, email, address, ownerId });
    res.status(201).json(store);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const listOwners = async (req, res) => {
  const owners = await User.findAll({ where: { role: 'owner' } });
  res.json(owners);
};

const ownerDashboard = async (req, res) => {
  const owner = req.user;
  const stores = await Store.findAll({ where: { ownerId: owner.id }, include: [{ model: Rating }] });
  const result = stores.map(s => ({
    storeId: s.id,
    name: s.name,
    averageRating: s.Ratings.length ? (s.Ratings.reduce((a,b)=>a+b.score,0)/s.Ratings.length) : null,
    ratings: s.Ratings
  }));
  res.json(result);
};

module.exports = { listStores, createStore, listOwners, ownerDashboard };