import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "express-async-handler";

// ✅ Middleware to check if the user is authenticated
export const protect = asyncHandler(async (req, res, next) => {
  console.log("🔍 Checking authentication...");

  let token;

  // 1️⃣ Check if token is in Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
    console.log("🛡️ Token from Authorization header:", token);
  }
  // 2️⃣ Check if token is in cookies (if using httpOnly cookies)
  else if (req.cookies && req.cookies.token) {
    token = req.cookies.token;
    console.log("🍪 Token from cookies:", token);
  }

  // 3️⃣ If no token, return error
  if (!token) {
    console.error("⛔ No token found! User not authenticated.");
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // 4️⃣ Verify JWT token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token verified! User ID:", decoded.id);

    // 5️⃣ Attach user object to request (excluding password)
    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      console.error("⛔ User not found in database.");
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    next(); // Move to next middleware/controller
  } catch (error) {
    console.error("⛔ Token verification failed:", error.message);
    res.status(401).json({ message: "Not authorized, token failed" });
  }
});

// ✅ Middleware to check if the user has the required role
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    console.log(`🔍 Checking role for user: ${req.user?.role}`);

    if (!req.user || !roles.includes(req.user.role)) {
      console.error(`⛔ Access denied! User role '${req.user?.role}' is not authorized.`);
      return res.status(403).json({ message: "Forbidden: Access denied" });
    }

    next();
  };
};
