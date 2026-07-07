// Importing the jsonwebtoken library for handling JWTs
const jwt = require('jsonwebtoken');
// Middleware function to authenticate requests using JWT
module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({
      message: 'Token missing'
    });
// Extracting the token from the Authorization header
  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();
  } catch {
    return res.status(401).json({
      message: 'Invalid token'
    });
  }
};
// console.log(process.env.JWT_SECRET);