import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  tripId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Trip",
    required: true,
  },
  seatsBooked: {
    type: Number,
    required: true,
    min: 1,
  },
  totalPrice: {
    type: Number,
    required: true,
    min: 0,
  },
  bookingDate: {
    type: Date,
    default: Date.now,
  },
  status: {
    type: String,
    enum: ["Pending", "Confirmed"],
    default: "Pending",
  },
  paymentInfo: {
    paymentMethod: {
      type: String,
      enum: ["Visa", "MasterCard", "PayPal", "Cash"],
      default: "Cash",
    },
    paymentStatus: {
      type: String,
      enum: ["Paid", "Unpaid", "Failed"],
      default: "Unpaid",
    },
    transactionId: {
      type: String,
    },
    paidAt: {
      type: Date,
    },
  },
}, {
  timestamps: true,
});

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
