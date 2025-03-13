import jwt from "jsonwebtoken";
import User from "../models/User.js";
import asyncHandler from "express-async-handler";

// Middleware to check if the user is authenticated
export const protect = asyncHandler(async (req, res, next) => {
  console.log("🔍 Checking authentication...");

  let token;

  // 1️⃣ Check if token is in the Authorization header
  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    const tokenFromHeader = req.headers.authorization.split(" ")[1];
    // Only use the token if it is not the literal string "undefined"
    if (tokenFromHeader && tokenFromHeader !== "undefined") {
      token = tokenFromHeader;
      console.log("🛡️ Token found in Authorization header:", token);
    }
  }
  // 2️⃣ Check if token is in cookies (if using httpOnly cookies) and not already set
  if (!token && req.cookies && req.cookies.token) {
    token = req.cookies.token;
    console.log("🍪 Token found in cookies:", token);
  }

  // 3️⃣ If no token, return error
  if (!token) {
    console.error("⛔ No token found! User not authenticated.");
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    // 4️⃣ Verify JWT token using the secret key from env variables
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log("✅ Token verified! User ID:", decoded.id);

    // 5️⃣ Attach user object to request (excluding password)
    req.user = await User.findById(decoded.id).select("-password");
    if (!req.user) {
      console.error("⛔ User not found in database.");
      return res.status(401).json({ message: "Not authorized, user not found" });
    }
    console.log("✅ User authenticated:", req.user.email);
    next(); // Move to next middleware/controller
  } catch (error) {
    console.error("⛔ Token verification failed:", error.message);
    res.status(401).json({ message: "Not authorized, token failed" });
  }
});

// Middleware to check if the user has the required role(s)
export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    console.log(`🔍 Checking role for user: ${req.user?.role}`);
    if (!req.user) {
      console.error("⛔ No user found in the request.");
      return res.status(403).json({ message: "Forbidden: User not found in request" });
    }
    if (!roles.includes(req.user.role)) {
      console.error(`⛔ Access denied! User role '${req.user?.role}' is not authorized.`);
      return res.status(403).json({ message: `Forbidden: Access denied. Required role(s): ${roles.join(', ')}` });
    }
    console.log(`✅ User role '${req.user.role}' is authorized.`);
    next(); // Proceed to the next middleware or route
  };
};

// Admin-only middleware
export const adminOnly = (req, res, next) => {
  console.log("🔍 Checking if user is Admin...");
  if (!req.user || req.user.role !== "Admin") {
    console.error("⛔ Access denied! Admins only.");
    return res.status(403).json({ message: "Forbidden: Admins only" });
  }
  console.log("✅ User is an Admin, access granted.");
  next();
};

// Organizer-only middleware
export const organizerOnly = (req, res, next) => {
  console.log("🔍 Checking if user is Organizer...");
  if (!req.user || req.user.role !== "Organizer") {
    console.error("⛔ Access denied! Organizers only.");
    return res.status(403).json({ message: "Forbidden: Organizers only" });
  }
  console.log("✅ User is an Organizer, access granted.");
  next();
};

// Middleware to check if the user is either Organizer or Admin
export const isOrganizerOrAdmin = (req, res, next) => {
  console.log("🔍 Checking if user is Organizer or Admin...");
  if (req.user && (req.user.role === "Organizer" || req.user.role === "Admin")) {
    console.log(`✅ User role '${req.user.role}' is authorized.`);
    next();
  } else {
    console.error("⛔ Access denied! Only Organizers or Admins allowed.");
    return res.status(403).json({ message: "Forbidden: Only Organizers or Admins allowed" });
  }
};
