import cron from 'node-cron';
import orderModel from '../models/orderModel.js';
import productModel from '../models/productModel.js';

// Function to restore stock for cancelled orders
const restoreStock = async (items) => {
  const operations = items.map(item => ({
    updateOne: {
      filter: { _id: item.productId },
      update: { 
        $inc: { stockCount: item.quantity }
      }
    }
  }));
  
  await productModel.bulkWrite(operations);
};

// Function to cancel expired orders
const cancelExpiredOrders = async () => {
  try {
    const now = new Date();
    const expiredOrders = await orderModel.find({
      status: 'pending',
      expiresAt: { $lt: now }
    });

    for (const order of expiredOrders) {
      await orderModel.findByIdAndUpdate(order._id, {
        status: 'cancelled',
        paymentStatus: 'failed'
      });
      await restoreStock(order.items);
    }

    if (expiredOrders.length > 0) {
      console.log(`Auto-cancelled ${expiredOrders.length} expired orders`);
    }
  } catch (err) {
    console.error('Error in order auto-cancellation:', err);
  }
};

// Run every minute to check for expired orders
const initOrderCron = () => {
  cron.schedule('* * * * *', cancelExpiredOrders);
  console.log('Order auto-cancellation cron job initialized');
};

export default initOrderCron;
