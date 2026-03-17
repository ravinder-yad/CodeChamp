// 🎯 CHECK SINGLE ROLE (Admin Only etc.)
const isAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access only" });
  }

  next();
};



// 🧠 DYNAMIC ROLE CHECK (Reusable)
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: `Access denied. Role (${req.user.role}) not allowed`
      });
    }

    next();
  };
};



// 🔐 SELF OR ADMIN ACCESS
const isSelfOrAdmin = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  const userIdFromParams = req.params.id;

  if (
    req.user.role === "admin" ||
    req.user._id.toString() === userIdFromParams
  ) {
    return next();
  }

  return res.status(403).json({
    message: "Access denied. Only owner or admin allowed"
  });
};



// 🏆 OPTIONAL: PREMIUM / PRO USER CHECK (future use)
const isPremium = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  if (req.user.role !== "premium") {
    return res.status(403).json({
      message: "Premium access required"
    });
  }

  next();
};



module.exports = {
  isAdmin,
  authorizeRoles,
  isSelfOrAdmin,
  isPremium
};