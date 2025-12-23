import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";
import { compare } from "bcrypt";

const maxAge = 3 * 24 * 60 * 60 * 1000; //3 days in milliseconds

const createToken = (email, userId, isAdmin) => {
  return jwt.sign({ email, userId, isAdmin }, process.env.JWT_KEY, {
    expiresIn: maxAge,
  });
};

export const signup = async (req, res, next) => {
  try {
    const { email, password, isAdmin, adminKey } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and Password are required");
    }

    let userIsAdmin = false;

    if (adminKey) {
      if (!process.env.ADMIN_KEY) {
        return res.status(500).send("Admin key not configured on server");
      }
      if (adminKey === process.env.ADMIN_KEY) {
        userIsAdmin = true;
      } else {
        return res.status(403).send("Invalid admin key");
      }
    } else if (isAdmin) {
      return res.status(403).send("Admin key required for admin signup");
    }

    const userData = await User.create({
      email,
      password,
      isAdmin: userIsAdmin,
    });

    const token = createToken(email, userData.id, userData.isAdmin);

    res.cookie("jwt", token, {
      maxAge,
      secure: true,
      sameSite: "None",
    });

    return res.status(201).json({
      userData: {
        id: userData.id,
        email: userData.email,
        profileSetup: userData.profileSetup,
        uniqueId: userData.uniqueId,
        isAdmin: userData.isAdmin || false,
      },
      token: token,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).send("An account already exists with this email");
    }

    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email && !password) {
      return res.status(400).send("Email and Password is required");
    }

    const userData = await User.findOne({ email });

    if (!userData) {
      return res.status(404).send("User with the given email not found");
    }
    const auth = await compare(password, userData.password);
    if (!auth) {
      return res.status(400).send("Password is incorrect");
    }

    const token = createToken(email, userData.id, userData.isAdmin || false);

    res.cookie("jwt", token, {
      maxAge,
      secure: true,
      sameSite: "None",
    });

    return res.status(200).json({
      userData: {
        id: userData.id,
        email: userData.email,
        profileSetup: userData.profileSetup,
        firstName: userData.firstName,
        lastName: userData.lastName,
        image: userData.image,
        color: userData.color,
        uniqueId: userData.uniqueId,
        isAdmin: userData.isAdmin || false,
      },
      token: token,
    });
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const createAdmin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and Password are required");
    }

    const userData = await User.create({
      email,
      password,
      isAdmin: true,
    });

    return res.status(201).json({
      userData: {
        id: userData.id,
        email: userData.email,
        uniqueId: userData.uniqueId,
        isAdmin: true,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).send("An account already exists with this email");
    }

    console.error(error);
    return res.status(500).send("Internal Server Error");
  }
};

export const getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, { password: 0 });
    return res.status(200).json(users);
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Server Error");
  }
};

export const getUserInfo = async (req, res, next) => {
  try {
    const userData = await User.findById(req.userId);
    if (!userData) {
      return res.status(404).send("User with the given id is not found");
    }

    return res.status(200).json({
      id: userData.id,
      email: userData.email,
      profileSetup: userData.profileSetup,
      firstName: userData.firstName,
      lastName: userData.lastName,
      image: userData.image,
      color: userData.color,
      uniqueId: userData.uniqueId,
    });
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Sever Error");
  }
};

export const getUserByUniqueId = async (req, res, next) => {
  try {
    const { uniqueId } = req.params;

    const userData = await User.findOne({ uniqueId });
    if (!userData) {
      return res.status(404).send("User with the given unique ID is not found");
    }

    return res.status(200).json({
      id: userData.id,
      firstName: userData.firstName,
      lastName: userData.lastName,
      uniqueId: userData.uniqueId,
    });
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Sever Error");
  }
};

export const updateProfile = async (req, res, next) => {
  try {
    const { userId } = req;
    const { firstName, lastName, color } = req.body;
    if (!firstName || !lastName) {
      return res.status(400).send("Firstname lastname and color is required");
    }

    const userData = await User.findByIdAndUpdate(
      userId,
      {
        firstName,
        lastName,
        color,
        profileSetup: true,
      },
      { new: true, runValidators: true }
    );
    if (!userData) {
      return res.status(404).send("User with the given id is not found");
    }

    return res.status(200).json({
      id: userData.id,
      email: userData.email,
      profileSetup: userData.profileSetup,
      firstName: userData.firstName,
      lastName: userData.lastName,
      image: userData.image,
      color: userData.color,
      uniqueId: userData.uniqueId,
    });
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Sever Error");
  }
};

export const logout = async (req, res, next) => {
  try {
    res.cookie("jwt", "", { maxAge: 1, secure: true, sameSite: "None" });

    return res.status(200).send("Logout successfully");
  } catch (error) {
    console.log({ error });
    return res.status(500).send("Internal Sever Error");
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userId } = req.params;

    const requestingUser = await User.findById(req.userId);
    if (!requestingUser?.isAdmin) {
      return res.status(403).send("Only administrators can delete users");
    }

    const userToDelete = await User.findById(userId);
    if (!userToDelete) {
      return res.status(404).send("User not found");
    }

    await User.findByIdAndDelete(userId);
    return res.status(200).send("User deleted successfully");
  } catch (error) {
    console.error("Delete user error:", error);
    return res.status(500).send("Internal Server Error");
  }
};
