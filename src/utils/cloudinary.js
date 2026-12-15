import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET, 
});
const uploadOnCloudinary = async(localFilePath) => {
    try {
      if (!localFilePath) return null;
      const uploadResult = await cloudinary.uploader.upload(localFilePath, {
        resource_type: "auto",
      });
      console.log(
        "File Uploaded on Cloudinary.File src:",
        uploadResult.secure_url
      );
      return uploadResult;
    } catch (error) {
      console.error("Cloudinary upload failed:", error);
      return null;
    } finally {
      if (localFilePath && fs.existsSync(localFilePath)) {
        fs.unlinkSync(localFilePath);
        }
        // once the file is uploaded or fail to upload,we sould like to delete it form our server
    }
};

export { uploadOnCloudinary}