const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    res.status(401).json({
      message: "Token not found",
    });
  }

  try {
    const output = jwt.verify(token, process.env.JWT_SECRATE);

    req.user = output;

    next();
  } catch (error) {
    res.status(401).json({
      message: "Token is invalid",
    });
  }
};

module.exports = authMiddleware;