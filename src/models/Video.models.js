import mongoose, { Schema } from "mongoose";
const videoSchema = new Schema(
  {
    owner: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Owner name is Required"],
      trim: true,
      index: true,
    },
    title: {
      type: String,
      lowercase: true,
      trim: true,
      required: [true, "Title is Required"],
    },
    videoFile: {
      type: String,
      required: [true, "URL of video is Required"],
    },
    description: {
      type: String,
      trim: true,
    },
    duration: {
      type: Number,
      required: [true, "Duration of video is required"],
    },
    thumNail: {
      type: String, // cloudinary,S3
      required: [true, "Thumbnail is Required"],
    },
    views: {
      type: Number,
      default: 0,
    },
    isPublished: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export const Video = mongoose.model("Video", videoSchema);
