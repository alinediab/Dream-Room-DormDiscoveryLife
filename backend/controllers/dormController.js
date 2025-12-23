import { Dorm } from "../models/dormModel.js";
import nodemailer from "nodemailer";
import { User } from "../models/userModel.js";

export const getAllDorms = async (req, res, next) => {
  try {
    const dorms = await Dorm.find().sort({ createdAt: -1 });
    return res.status(200).json(dorms);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const getDormById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const dorm = await Dorm.findById(id);

    if (!dorm) {
      return res.status(404).send("Dorm not found");
    }

    return res.status(200).json(dorm);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const createDorm = async (req, res, next) => {
  try {
    console.log("Create dorm request received");
    console.log("Request body:", JSON.stringify(req.body, null, 2));
    console.log("Files:", req.files);
    console.log("User ID:", req.userId);

    let dormData;

    try {
      if (req.body.dormData) {
        dormData = JSON.parse(req.body.dormData);
      } else {
        dormData = req.body;
        console.log("Using direct body for dormData:", dormData);
      }
    } catch (parseError) {
      console.error("Error parsing dormData:", parseError);
      return res.status(400).json({ message: "Invalid dorm data format" });
    }

    console.log("Parsed dorm data:", dormData);

    if (!dormData.name || !dormData.description || !dormData.contactEmail) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    if (
      !dormData.priceRange ||
      typeof dormData.priceRange.min !== "number" ||
      typeof dormData.priceRange.max !== "number"
    ) {
      return res.status(400).json({ message: "Invalid price range format" });
    }

    let images = [];

    if (req.files && req.files.length > 0) {
      console.log("Processing uploaded files");
      images = req.files.map((file) => {
        return `/uploads/${file.filename}`;
      });
    } else if (dormData.images && Array.isArray(dormData.images)) {
      console.log("Using provided image URLs");
      images = dormData.images;
    }

    console.log("Final image paths:", images);

    const newDorm = await Dorm.create({
      name: dormData.name,
      description: dormData.description,
      priceRange: dormData.priceRange,
      hasShuttle: dormData.hasShuttle,
      hasWeeklyCleaning: dormData.hasWeeklyCleaning,
      hasLaundry: dormData.hasLaundry,
      distanceToCampus: dormData.distanceToCampus,
      contactName: dormData.contactName,
      contactEmail: dormData.contactEmail,
      contactPhone: dormData.contactPhone,
      images: images,
    });

    console.log("Dorm created successfully:", newDorm._id);

    return res.status(201).json(newDorm);
  } catch (error) {
    console.error("Error creating dorm:", error.message);
    console.error("Error stack:", error.stack);
    return res.status(500).json({
      message: "Internal Server Error",
      details: error.message,
      stack: error.stack,
    });
  }
};

export const updateDorm = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedDorm = await Dorm.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!updatedDorm) {
      return res.status(404).send("Dorm not found");
    }

    return res.status(200).json(updatedDorm);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const deleteDorm = async (req, res, next) => {
  try {
    const { id } = req.params;

    const deletedDorm = await Dorm.findByIdAndDelete(id);

    if (!deletedDorm) {
      return res.status(404).send("Dorm not found");
    }

    return res.status(200).json({ message: "Dorm deleted successfully" });
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const bookDorm = async (req, res, next) => {
  try {
    console.log("Booking request received:", req.body);
    const { dormId, userId, userEmail, userName, roommateNames } = req.body;

    if (!dormId || !userId || !userEmail || !roommateNames) {
      console.log("Missing required fields:", {
        dormId,
        userId,
        userEmail,
        roommateNames,
      });
      return res.status(400).json({ message: "Missing required fields" });
    }

    const dorm = await Dorm.findById(dormId);
    if (!dorm) {
      console.log("Dorm not found:", dormId);
      return res.status(404).json({ message: "Dorm not found" });
    }

    console.log("Dorm found:", dorm.name);

    const roommates = roommateNames.map((name) => {
      return { name: name };
    });

    if (
      !process.env.EMAIL_SERVICE ||
      !process.env.EMAIL_USER ||
      !process.env.EMAIL_PASS
    ) {
      console.error(
        "Email configuration missing. Required: EMAIL_SERVICE, EMAIL_USER, EMAIL_PASS"
      );
      return res.status(500).json({
        message: "Email service not configured properly",
        details: "Server is missing email configuration",
      });
    }

    const transporter = nodemailer.createTransport({
      service: process.env.EMAIL_SERVICE,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      debug: true,
    });

    console.log("Verifying email connection...");
    await transporter.verify();
    console.log("Email connection verified successfully");

    const dormOwnerMailOptions = {
      from: process.env.EMAIL_USER,
      to: dorm.contactEmail,
      subject: `Booking Request for ${dorm.name}`,
      html: `
        <h2>Booking Request</h2>
        <p><strong>Dorm:</strong> ${dorm.name}</p>
        <p><strong>From:</strong> ${userName} (${userEmail})</p>
        <p><strong>Roommates:</strong> ${
          roommates.map((r) => r.name).join(", ") || "None specified"
        }</p>
        <p>Please contact the user directly to proceed with the booking process.</p>
      `,
    };

    const userMailOptions = {
      from: process.env.EMAIL_USER,
      to: userEmail,
      subject: `Your Booking Request for ${dorm.name}`,
      html: `
        <h2>Booking Request Confirmation</h2>
        <p>Your request to book a room at <strong>${
          dorm.name
        }</strong> has been sent to the dorm owner.</p>
        <p><strong>Dorm Contact:</strong> ${dorm.contactName} (${
        dorm.contactEmail
      }, ${dorm.contactPhone})</p>
        <p><strong>Roommates:</strong> ${
          roommates.map((r) => r.name).join(", ") || "None specified"
        }</p>
        <p>The dorm owner will contact you shortly to proceed with the booking process.</p>
      `,
    };

    console.log("Sending email to dorm owner:", dorm.contactEmail);
    await transporter.sendMail(dormOwnerMailOptions);
    console.log("Email sent to dorm owner successfully");

    console.log("Sending email to user:", userEmail);
    await transporter.sendMail(userMailOptions);
    console.log("Email sent to user successfully");

    return res
      .status(200)
      .json({ message: "Booking request sent successfully" });
  } catch (error) {
    console.error("Booking error:", error);
    return res.status(500).json({
      message: "Internal Server Error",
      details: error.message,
    });
  }
};
