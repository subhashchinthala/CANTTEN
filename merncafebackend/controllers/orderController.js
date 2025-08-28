import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import mongoose from "mongoose";

// Helper function to check stock availability
const checkStockAvailability = async (items) => {
  for (const item of items) {
    const product = await productModel.findById(item.productId);
    if (!product || product.stockCount < item.quantity) {
      return false;
    }
  }
  return true;
};

// Helper function to update stock
const updateStock = async (items, increase = false) => {
  const operations = items.map(item => ({
    updateOne: {
      filter: { _id: item.productId },
      update: { 
        $inc: { 
          stockCount: increase ? item.quantity : -item.quantity 
        }
      }
    }
  }));
  
  await productModel.bulkWrite(operations);
};

const newOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const { items, email, userId } = req.body;
    
    // Check stock availability
    const isAvailable = await checkStockAvailability(items);
    if (!isAvailable) {
      return res.status(400).json({ message: "Some items are out of stock" });
    }
    
    // Calculate expiry time (15 minutes from now)
    const expiresAt = new Date();
    expiresAt.setMinutes(expiresAt.getMinutes() + 15);
    
    // Create order
    const order = await orderModel.create([{
      ...req.body,
      expiresAt,
      status: 'pending'
    }], { session });
    
    // Decrease stock
    await updateStock(items);
    
    await session.commitTransaction();
    
    // Schedule auto-cancellation after 15 minutes
    setTimeout(async () => {
      const dbOrder = await orderModel.findById(order[0]._id);
      if (dbOrder && dbOrder.status === 'pending') {
        await orderModel.findByIdAndUpdate(order[0]._id, { 
          status: 'cancelled',
          paymentStatus: 'failed'
        });
        await updateStock(items, true); // Restore stock
      }
    }, 15 * 60 * 1000);
    
    res.status(201).json(order[0]);
  } catch (err) {
    await session.abortTransaction();
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  } finally {
    session.endSession();
  }
};

const showOrders = async (req, res) => {
  try {
    const id = req.params.id;
    const result = await orderModel.find({ email: id })
      .populate('items.productId', 'productName imgUrl');
    res.status(200).json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const showAllOrders = async (req, res) => {
  try {
    const { status = "", page = 1, limit = 5 } = req.query;
    const skip = (page - 1) * limit;
    const count = await orderModel.countDocuments({ 
      status: { $regex: status, $options: 'i' } 
    });
    const total = Math.ceil(count / limit);
    const result = await orderModel
      .find({ status: { $regex: status, $options: 'i' } })
      .populate('items.productId', 'productName imgUrl')
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });
    res.status(200).json({ orders: result, total });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
};

const updateOrder = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    const id = req.params.id;
    const { status, paymentStatus } = req.body;
    
    const order = await orderModel.findById(id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }
    
    if (status === 'cancelled' && order.status !== 'cancelled') {
      // Restore stock if order is being cancelled
      await updateStock(order.items, true);
    }
    
    const result = await orderModel.findByIdAndUpdate(
      id,
      { $set: { status, paymentStatus } },
      { new: true, session }
    );
    
    await session.commitTransaction();
    res.status(200).json(result);
  } catch (err) {
    await session.abortTransaction();
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  } finally {
    session.endSession();
  }
};

export { newOrder, showOrders, showAllOrders, updateOrder };
