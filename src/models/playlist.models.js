/*
_id string pk
  owner ObjectId user
  vidoes ObjectId[] video
  createdAt Date
  UpdatedAt Date
  title string
  description string
*/
import mongoose, { Schema } from "mongoose";
const subscriptionSchema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId, //one who is subscribing
      ref: "User",
      required: [true, "Owner Id is Required"],
      trim: true,
    },
    videos: [
      {
        type: Schema.Types.ObjectId, //whom  you are subscribing
        ref: "Video",
        required: true,
        index: true,
      },
    ],
    title: {
      type: String,
      required: [true, "Playlist name is required"],
    },
    description: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Subscription = mongoose.model("subscription", subscriptionSchema);
