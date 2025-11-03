import multer from "multer";
import path from "path";

// define the storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "assets/");
  },

  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname)); // Use a unique filename based on timestamp  },
  },
});

//define the limits
const limits = {
  fileSize: 50 * 1024 * 1024, //file limit to 1 MB
};

// Filter to accept only image files
const fileFilter = (req, file, cb) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
  //Before saving the uploaded file, Multer checks what kind of file it actually is (via file.mimetype)
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Accept the file
  } else {
    cb(new Error("Only image files are allowed!"), false); // Reject the file
  }
};

export const uploadMulter = multer({
  storage,
  limits,
  fileFilter,
});
