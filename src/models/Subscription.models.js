/*
  _id string pk
  subscriber ObjectId user
  channel  ObjectId user
  createdAt Date
  UpdatedAt Date
  */
import mongoose, { Schema } from "mongoose";
const subscriptionSchema = new Schema(
  {
    subscriber: {
      type: Schema.Types.ObjectId, //one who is subscribing
      ref: "User",
      required: [true, "Subscriber Id is Required"],
      trim: true,
    },
    channel: {
      type: Schema.Types.ObjectId, //whom  you are subscribing
      ref: "User",
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Subscription = mongoose.model("subscription", subscriptionSchema);
