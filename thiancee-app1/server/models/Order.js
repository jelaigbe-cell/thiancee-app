import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    customer: Object,
    items: Array,
    total: Number,
    status: {
      type: String,
      default: "pending"
    }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);