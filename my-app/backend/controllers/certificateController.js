import Certificate from "../models/Certificate.js";
import PDFDocument from "pdfkit";
import xlsx from "xlsx";
import crypto from "crypto";

// CREATE CERTIFICATE
export const createCertificate = async (req, res) => {
  try {
    const { studentName, email, course } = req.body;

    const certificateId = crypto.randomBytes(4).toString("hex");

    const certificate = await Certificate.create({
      certificateId,
      studentName,
      email,
      course
    });

    res.status(201).json({
      message: "Certificate created successfully",
      certificateId: certificate.certificateId
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// GET CERTIFICATE BY ID
export const getCertificateById = async (req, res) => {
  try {
    const certificate = await Certificate.findOne({
      certificateId: req.params.certId
    });

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.json(certificate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔥 DOWNLOAD CERTIFICATE AS PDF (UPDATED DESIGN)
export const downloadCertificatePDF = async (req, res) => {
  try {
    const certificate = await Certificate.findOne({
      certificateId: req.params.certId
    });

    if (!certificate) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    const doc = new PDFDocument({ size: "A4", margin: 60 });

    res.setHeader(
      "Content-Disposition",
      `attachment; filename=${certificate.certificateId}.pdf`
    );
    res.setHeader("Content-Type", "application/pdf");

    doc.pipe(res);

    // 🔹 Border
    doc.rect(25, 25, 545, 770).stroke();

    doc.moveDown(4);

    // 🔹 Title
    doc
      .fontSize(26)
      .text("CERTIFICATE OF COMPLETION", {
        align: "center",
        underline: true
      });

    doc.moveDown(3);

    // 🔹 Certificate ID
    doc
      .fontSize(12)
      .text(`Certificate ID: ${certificate.certificateId}`, {
        align: "center"
      });

    doc.moveDown(4);

    // 🔹 Main text
    doc.fontSize(14).text("This is to certify that", { align: "center" });

    doc.moveDown(2);

    doc
      .fontSize(22)
      .text(certificate.studentName, {
        align: "center"
      });

    doc.moveDown(2);

    doc
      .fontSize(14)
      .text("has successfully completed the course", {
        align: "center"
      });

    doc.moveDown(1);

    doc
      .fontSize(18)
      .text(`"${certificate.course}"`, { align: "center" });

    doc.moveDown(4);

    // 🔹 Email
    doc
      .fontSize(12)
      .text(`Email: ${certificate.email}`, { align: "center" });

    doc.moveDown(6);

    // 🔹 Signature
    doc
      .fontSize(14)
      .text("Authorized Signature", { align: "right" });

    doc.end();
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




export const bulkUploadCertificates = async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    // 🔥 IMPORTANT LINE
    const workbook = xlsx.read(req.file.buffer, { type: "buffer" });

    const sheetName = workbook.SheetNames[0];
    const sheetData = xlsx.utils.sheet_to_json(workbook.Sheets[sheetName]);

    console.log("Excel Data:", sheetData);

    let totalInserted = 0;

    for (let data of sheetData) {

      const existing = await Certificate.findOne({ email: data.email });
      if (existing) continue;

      const certificateId =
        "CERT-" + Date.now() + "-" + Math.floor(Math.random() * 1000);

      await Certificate.create({
        certificateId,
        studentName: data.studentName,
        email: data.email,
        course: data.course,
        year: data.year
      });
      totalInserted++;
    }

    res.status(200).json({
      message: "Bulk upload successful ✅",
      totalInserted
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Upload failed" });
  }
};