import { Router } from "express";
import {
  getAllUsers,
  getUserTasks,
  updateUser,
  deleteUser,
  registerUser,
  verifyUserEmail,
  loginUser,
  resendVerificationEmail,
} from "../controllers/users.controller.js";

const router = Router();



router.post("/", registerUser);

router.get("/", getAllUsers);

router.post("/login", loginUser)

router.put("/:id", updateUser);

router.delete("/:id", deleteUser);

// get user's tasks
router.get("/:id/tasks", getUserTasks);

router.get("/verify/:id/:token", verifyUserEmail);

// resend verification
router.post("/resend/verification", resendVerificationEmail);



export default router;