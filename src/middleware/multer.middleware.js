import multer from "multer";
import crypto from "node:crypto";

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./public/temp");
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
        if (err) return cb(err);
        const filename = file.fieldname + "-" + raw.toString("hex")+extension;
      cb(null, filename);
    });
  },
});

const upload = multer({ storage,
    limits: {
        fileSize: 10 * 1024 * 1024,
        files: 5
    }
});

export default upload;

// Multer is Node.js middleware used with Express to handle multipart/form-data requests. It processes incoming file uploads and makes text fields available through req.body and uploaded file information through req.file or req.files. Depending on the storage configuration, files can be stored on disk or in memory.


// We use crypto.randomBytes(16) to generate unpredictable filenames and avoid filename collisions when multiple users upload files with identical original names. It generates 16 cryptographically secure random bytes, which we convert into hexadecimal format. Multer uses this generated filename to temporarily store the uploaded file locally. Then our controller uploads it to Cloudinary, saves the returned URL and relevant metadata in MongoDB, and removes the temporary file.