const { User } = require('../models');

const listUsers = async (req, res) => {
  const { name, email, address, role } = req.query;
  const where = {};
  if (name) where.name = name;
  if (email) where.email = email;
  if (address) where.address = address;
  if (role) where.role = role;
  const users = await User.findAll({ where });
  res.json(users);
};

const getUser = async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ message: 'Not found' });
  res.json(user);
};

const createUser = async (req, res) => {
  try {
    const { name, email, password, address, role } = req.body;
    const user = await User.create({ name, email, password, address, role });
    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

const updatePassword = async (req, res) => {
  const user = req.user;
  const { password } = req.body;
  user.password = password;
  await user.save();
  res.json({ message: 'Password updated' });
};

module.exports = { listUsers, getUser, createUser, updatePassword };