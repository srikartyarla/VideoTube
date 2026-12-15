/*
_id string pk
content String
owner ObjectId User
createdAt Date
updateAt Date
*/
import mongoose, { Schema } from "mongoose";
const TweetSchema = new Schema(
  {
    content: {
      type: String,
      trim: true,
      required: true,
    },
    owner: {
      type: Schema.Types.ObjectId,
      required: [true, "Owner is required"],
      ref: "User",
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

export const Tweet = mongoose.model("Tweet", TweetSchema);
