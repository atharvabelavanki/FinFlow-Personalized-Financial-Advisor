import express from "express";
import {signUp, login, getCurrentUser, updateUser} from "../controllers/userController.js";
import jwt from "jsonwebtoken";

const router = express.Router();

const authenticateUser = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) {
        return res.status(401).json({ success: false, message: "No token provided" });
    }

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({ success: false, message: "Invalid token" });
        }
        req.user = decoded; // decoded contains the user's id
        next();
    });
};


router.post("/login", login);
router.post("/signup", signUp);
router.get('/getCurrentUser', getCurrentUser);
router.put('/updateUser', authenticateUser, updateUser);

export default router;