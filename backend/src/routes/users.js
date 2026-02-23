const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { listUsers, getUser, createUser, updatePassword } = require('../controllers/userController');

// admin endpoints
router.get('/', authenticate, authorize(['admin']), listUsers);
router.get('/:id', authenticate, authorize(['admin']), getUser);
router.post('/', authenticate, authorize(['admin']), createUser);

// common
router.put('/me/password', authenticate, updatePassword);

module.exports = router;