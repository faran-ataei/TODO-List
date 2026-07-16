import User from "../model/user.model.js";
import VerifyEmail from "../model/verifyEmail.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";
import Todo from "../model/todos.model.js";
import jwt from "jsonwebtoken";

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const getUserTasks = async (req, res) => {
  try {
    const { id: userId } = req.params;
    const userTasks = await Todo.find({ userId: userId });
    if (!userTasks) {
      return res.status(404).json({ message: "No tasks found for this user" });
    }
    res.status(200).json(userTasks);
  } catch (error) {
    console.error("Error fetching user tasks:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const updateUser = async (req, res) => {
  try {
    const { id: _id } = req.params;
    const newUserData = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      _id,
      { ...newUserData, _id },
      { new: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id: _id } = req.params;
    const userTasks = await Todo.find({ userId: _id });
    if (userTasks) {
      await Todo.deleteMany({ userId: _id });
    }
    const deletedUser = await User.findOneAndDelete({ _id });
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const registerUser = async (req, res) => {
  const { password, ...restOfData } = req.body;
  try {
    const existingUser = await User.findOne({ email: restOfData.email });

    if (existingUser) {
      return res.status(404).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      password: hashedPassword,
      ...restOfData,
    });

    const newVerifyEmail = await VerifyEmail({
      userId: newUser._id,
      token: crypto.randomBytes(32).toString("hex"),
    });

    const message = `Please click the following link to verify your email: ${process.env.BASE_URL}/api/users/verify/${newUser._id}/${newVerifyEmail.token}`;

    await sendEmail(newUser.email, "Verify your email", message);

    await newUser.save();
    await newVerifyEmail.save();

    res.status(201).json({
      message:
        "User registered successfully. Please check your email to verify your account.",
    });
  } catch (error) {
    console.error("Error registering user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const verifyUserEmail = async (req, res) => {
  try {
    const { id: userId, token } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const verifyToken = await VerifyEmail.findOne({
      userId: userId,
    });
    if (!token || !verifyToken) {
      return res.status(400).json({ message: "Invalid verification token" });
    }
    if (token !== verifyToken.token) {
      return res.status(400).json({ message: "Invalid verification token" });
    }

    user.verified = true;
    await user.save();
    await verifyToken.deleteOne();

    res
      .status(200)
      .send(
        "<div style='position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);'><h1 style='text-align: center; color: green; font-size: 2rem; font-weight: bold;'>Email verified successfully. You can now log in.</h1></div>"
      );
  } catch (error) {
    console.error("Error verifying user email:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const resendVerificationEmail = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res
      .status(400)
      .json({ message: "Email and password are required." });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    if (user.verified) {
      return res.status(400).json({ message: "Email already verified" });
    }

    // Check for existing active token
    const existingToken = await VerifyEmail.findOne({ userId: user._id });
    if (existingToken) {
      return res.status(429).json({
        message:
          "A verification email has already been sent. Please wait until it expires.",
      });
    }

    // Create new token
    const token = crypto.randomBytes(32).toString("hex");
    const newVerifyEmail = new VerifyEmail({
      userId: user._id,
      token,
    });

    await newVerifyEmail.save();

    const message = `Please click the following link to verify your email: ${process.env.BASE_URL}/api/users/verify/${user._id}/${token}`;
    await sendEmail(user.email, "Verify your email", message);

    res
      .status(200)
      .json({ message: "Verification email resent successfully." });
  } catch (error) {
    console.error("Error resending verification email:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (!user.verified) {
      return res.status(401).json({ message: "Please verify your email" });
    }
    const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, {
      expiresIn: "30m",
    });
    res
      .status(200)
      .json({ token, user: { id: user._id, username: user.username } });
  } catch (error) {
    console.error("Error logging in user:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export {
  getAllUsers,
  getUserTasks,
  updateUser,
  deleteUser,
  registerUser,
  verifyUserEmail,
  loginUser,
  resendVerificationEmail,
};
