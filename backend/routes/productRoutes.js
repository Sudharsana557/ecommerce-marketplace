const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getVendorProducts,
  upload
} = require('../controllers/productController');
const auth = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');

router.get('/', getProducts);
router.get('/vendor/my', auth, roleCheck('vendor'), getVendorProducts);
router.get('/:id', getProduct);
router.post('/', auth, roleCheck('vendor'), upload.single('image'), createProduct);
router.put('/:id', auth, roleCheck('vendor', 'admin'), upload.single('image'), updateProduct);
router.delete('/:id', auth, roleCheck('vendor', 'admin'), deleteProduct);

module.exports = router;
