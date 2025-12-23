
import { University } from "../models/universityModel.js";

export const getUniversityInfo = async (req, res, next) => {
  try {
    const university = await University.findOne();
    
    if (!university) {
      return res.status(404).send("University information not found");
    }
    
    return res.status(200).json(university);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const createUniversityInfo = async (req, res, next) => {
  try {
    const {
      name,
      campus,
      description,
      address,
      contactEmail,
      contactPhone,
      website,
      images,
    } = req.body;
    
    const existingUniversity = await University.findOne();
    if (existingUniversity) {
      return res.status(400).send("University information already exists");
    }
    
    const newUniversity = await University.create({
      name,
      campus,
      description,
      address,
      contactEmail,
      contactPhone,
      website,
      images: images || [],
    });
    
    return res.status(201).json(newUniversity);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const updateUniversityInfo = async (req, res, next) => {
  try {
    const updateData = req.body;
    
    const university = await University.findOne();
    if (!university) {
      return res.status(404).send("University information not found");
    }
    
    const updatedUniversity = await University.findByIdAndUpdate(
      university._id,
      updateData,
      { new: true, runValidators: true }
    );
    
    return res.status(200).json(updatedUniversity);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};
