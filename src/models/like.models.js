/*
_id string pk
comment ObjectId comment
video ObjectId video
updatedAt Date
likedBy ObjectId
tweet ObjectId tweet  
*/
import mongoose, { Schema } from "mongoose";
const likeSchema = new Schema(
  {
    likedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      trim: true,
    },
    comment: {
      type: Schema.Types.ObjectId,
      ref: "Comment",
      required: true,
      trim: true,
    },
    tweet: {
      type: Schema.Types.ObjectId,
      ref: "Tweet",
      required: true,
      trim: true,
    },
    video: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
        required: true,
        index: true,
      },
    ],
  },
  {
    timestamps: true,
  }
);

export const likes = mongoose.model("likes", likeSchema);
