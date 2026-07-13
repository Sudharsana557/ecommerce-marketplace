const express = require('express');
const router = express.Router();
const {
  createOrder,
  getMyOrders,
  getVendorOrders,
  updateOrderStatus,
  getOrder
} = require('../controllers/orderController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.post('/', auth, roleCheck('customer'), createOrder);
router.get('/my', auth, getMyOrders);
router.get('/vendor', auth, roleCheck('vendor'), getVendorOrders);
router.put('/:id/status', auth, roleCheck('vendor', 'admin'), updateOrderStatus);
router.get('/:id', auth, getOrder);

module.exports = router;
