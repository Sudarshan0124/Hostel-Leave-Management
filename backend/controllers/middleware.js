const jwt = require('jsonwebtoken');
require('dotenv').config();

function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header missing' });
  }

  if (!authHeader.toLowerCase().startsWith('bearer ')) {
    return res.status(400).json({ error: 'Invalid token format' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.studentId) {
      req.studentId = decoded.studentId;
    } else if (decoded.parentId) {
      req.parentId = decoded.parentId;
    } else if (decoded.wardenId) {
      req.wardenId = decoded.wardenId;
    }

    next();

  } catch (err) {
    console.error(err);
    return res.status(401).json({
      error: 'Error while verifying token',
      details: err.message
    });
  }
}

module.exports = authMiddleware;
