import fs from "fs";
import multer from "multer";
import path from "path";

// Ensure the upload directory exists
const uploadDir = path.join("uploads", "resumes");
fs.mkdirSync(uploadDir, { recursive: true }); // ✅ create if not exists

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, uploadDir);
	},
	filename: function (req, file, cb) {
		const applicantName = req.body.name || "resume"; // adjust if needed
		cb(null, `${applicantName} - Resume.pdf`);
	},
});

const upload = multer({ storage });
export default upload;
