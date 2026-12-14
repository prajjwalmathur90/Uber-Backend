import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    passenger: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    source: {
      latitude: {
        type: number,
      },
      longitude: {
        type: number,
      },
    },
    destination: {
      latitude: {
        type: number,
      },
      longitude: {
        type: number,
      },
    },
    fare: Number,
    status: {
      type: String,
      enum: ["accepted", "pending", "completed", "cancelled"],
      default: "pending",
    },
    feedback: String,
    rating: Number,
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      versionKey: false,
      transform: (_doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.password;
        return ret;
      },
    },
  },
);

const Booking = mongoose.model("Booking", bookingSchema);

export default Booking;
