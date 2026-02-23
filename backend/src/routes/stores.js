const express = require('express');
const router = express.Router();
const { authenticate, authorize } = require('../middleware/auth');
const { listStores, createStore, listOwners, ownerDashboard } = require('../controllers/storeController');

// anyone authenticated can list
router.get('/', authenticate, listStores);

// admin can create and list owners
router.post('/', authenticate, authorize(['admin']), createStore);
router.get('/owners', authenticate, authorize(['admin']), listOwners);

// store owner dashboard
router.get('/dashboard', authenticate, authorize(['owner']), ownerDashboard);

module.exports = router;