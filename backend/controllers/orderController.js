const Order = require('../models/Order');
const Product = require('../models/Product');
const sendEmail = require('../utils/sendEmail');
// @desc    Create new order
// @route   POST /api/orders
exports.createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No order items'
      });
    }

    // Validate stock and build order items
    const orderItems = [];
    let totalPrice = 0;

    for (const item of items) {
      const product = await Product.findById(item.product);
      
      if (!product) {
        return res.status(404).json({
          success: false,
          message: `Product not found: ${item.product}`
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${product.name}. Available: ${product.stock}`
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        image: product.image,
        vendor: product.vendor
      });

      totalPrice += product.price * item.quantity;

      // Decrease stock
      product.stock -= item.quantity;
      await product.save();
    }

    const paymentMode = req.body.paymentMethod || 'COD';

    const order = await Order.create({
      customer: req.user._id,
      items: orderItems,
      shippingAddress,
      totalPrice,
      paymentMethod: paymentMode
    });

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; color: #333; max-width: 600px;">
        <h2 style="color: #1fa2ff;">Order Placed Successfully!</h2>
        <p>Dear ${req.user.name},</p>
        <p>Your order has been placed successfully. Below are your order details:</p>
        <ul style="border-top: 1px solid #ddd; border-bottom: 1px solid #ddd; padding: 15px 0; list-style: none;">
          ${orderItems.map(item => `
            <li style="margin-bottom: 10px; display: flex; justify-content: space-between;">
              <span>${item.name} (x${item.quantity})</span>
              <strong>₹${(item.price * item.quantity).toLocaleString()}</strong>
            </li>
          `).join('')}
        </ul>
        <p><strong>Total Price:</strong> ₹${totalPrice.toLocaleString()}</p>
        <p><strong>Payment Method:</strong> ${paymentMode}</p>
        <p><strong>Payment Status:</strong> 
          <span style="color: ${paymentMode === 'UPI' ? '#28a745' : '#f39c12'}">
            ${paymentMode === 'UPI' ? 'Paid / Completed' : 'Pending (Cash on Delivery)'}
          </span>
        </p>
        <br/>
        <p>Thank you for shopping with us!</p>
      </div>
    `;

    let emailUrl = null;
    try {
      emailUrl = await sendEmail({
        email: req.user.email,
        subject: 'Your Order Confirmation - e-com Marketplace',
        html: emailHtml
      });
    } catch (err) {
      console.error("Email sending skipped/failed, but order created:", err);
    }

    res.status(201).json({
      success: true,
      order,
      emailUrl
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get my orders (customer)
// @route   GET /api/orders/my
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.user._id })
      .populate('items.product', 'name image')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get vendor orders
// @route   GET /api/orders/vendor
exports.getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'items.vendor': req.user._id })
      .populate('customer', 'name email')
      .sort({ createdAt: -1 });

    // Filter items to only show vendor's items
    const vendorOrders = orders.map(order => {
      const orderObj = order.toObject();
      orderObj.items = orderObj.items.filter(
        item => item.vendor.toString() === req.user._id.toString()
      );
      return orderObj;
    });

    res.json({
      success: true,
      orders: vendorOrders
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update order item status (vendor)
// @route   PUT /api/orders/:id/status
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status, itemId } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    if (itemId) {
      // Update specific item status
      const item = order.items.id(itemId);
      if (!item) {
        return res.status(404).json({
          success: false,
          message: 'Order item not found'
        });
      }

      // Verify vendor owns this item
      if (item.vendor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized'
        });
      }

      item.status = status;
    } else {
      // Update entire order status (admin)
      order.status = status;
    }

    // Update overall order status based on items
    const allStatuses = order.items.map(item => item.status);
    if (allStatuses.every(s => s === 'delivered')) {
      order.status = 'delivered';
    } else if (allStatuses.every(s => s === 'cancelled')) {
      order.status = 'cancelled';
    } else if (allStatuses.some(s => s === 'shipped')) {
      order.status = 'shipped';
    } else if (allStatuses.some(s => s === 'processing')) {
      order.status = 'processing';
    }

    await order.save();

    res.json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'name email')
      .populate('items.product', 'name image');

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      });
    }

    // Check authorization
    if (
      order.customer._id.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin' &&
      !order.items.some(item => item.vendor.toString() === req.user._id.toString())
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized'
      });
    }

    res.json({
      success: true,
      order
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
