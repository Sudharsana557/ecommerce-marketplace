const roleCheck = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Role '${req.user.role}' is not authorized to access this resource`
      });
    }

    // Additional check for vendors - must be approved
    if (req.user.role === 'vendor' && !req.user.isApproved) {
      return res.status(403).json({
        success: false,
        message: 'Your vendor account is pending approval'
      });
    }

    next();
  };
};

module.exports = roleCheck;
