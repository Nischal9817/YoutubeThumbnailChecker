import express from "express";
import { registerUser,loginUser } from "../contollers/userController.js";
import User from "../models/user.js";
import authenticate from "../middlewares/authMiddleware.js"
const router = express.Router();

router.post("/register",registerUser);
router.post("/login",loginUser)
router.get('/profile',authenticate, async (req, res) => {
    try {
      const user = await User.findById(req.body.userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json({ user });
    } catch (error) {
      console.error('Error fetching user profile:', error);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });
export default router