import multer from "multer";
import express from "express";
import {
  createCertificate,
  getCertificateById,
  downloadCertificatePDF,
  bulkUploadCertificates
} from "../controllers/certificateController.js";
import Certificate from "../models/Certificate.js";

import authMiddleware from "../middlewares/authMiddleware.js";
import roleMiddleware from "../middlewares/roleMiddleware.js";

const router = express.Router();

// Multer config
const storage = multer.memoryStorage();
const upload = multer({ storage });

/* ===============================
   🔹 CREATE CERTIFICATE (Admin)
================================ */
router.post(
  "/create",
  authMiddleware,
  roleMiddleware("admin"),
  createCertificate
);

/* ===============================
   🔹 BULK UPLOAD (Admin)
================================ */
router.post(
  "/bulk-upload",
  authMiddleware,
  roleMiddleware("admin"),
  upload.single("file"),
  bulkUploadCertificates
);

/* ===============================
   🔹 VERIFY CERTIFICATE (Public)
================================ */
router.get("/verify/:certId", getCertificateById);

/* ===============================
   🔹 DOWNLOAD PDF
================================ */
router.get("/download/:certId", downloadCertificatePDF);

router.get("/user-certificate/:email", async (req, res) => {

  try {

    const cert = await Certificate.findOne({ email: req.params.email });

    if (!cert) {
      return res.status(404).json({ message: "No certificate found" });
    }

    res.json({ certificateId: cert.certificateId });

  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }

});

export default router;