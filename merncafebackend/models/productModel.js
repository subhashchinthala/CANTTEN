import mongoose from "mongoose";

const productSchema = mongoose.Schema(
  {
    productName: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    imgUrl: { type: String, required: true },
    stockCount: { type: Number, required: true, default: 0 },
    category: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
