import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    orderValue: { type: Number, required: true },
    status: { 
      type: String, 
      enum: ['pending', 'paid', 'preparing', 'ready', 'completed', 'cancelled'],
      default: "pending" 
    },
    email: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [{
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
      quantity: { type: Number, required: true },
      price: { type: Number, required: true },
      name: { type: String, required: true }
    }],
    expiresAt: { type: Date, required: true },
    paymentStatus: { type: String, enum: ['pending', 'completed', 'failed'], default: 'pending' }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
