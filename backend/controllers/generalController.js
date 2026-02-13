require('dotenv').config();
const jwt = require('jsonwebtoken');

async function getType(req, res) {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ error: 'Authorization header is missing' });
  }

  if (!authHeader.startsWith('Bearer ')) {
    return res.status(400).json({ error: 'Invalid token format' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.studentId) {
      return res.json({ type: 'student' });
    }

    if (decoded.parentId) {
      return res.json({ type: 'parent' });
    }

    if (decoded.wardenId) {
      return res.json({ type: 'warden' });
    }

    return res.status(400).json({ error: 'Invalid user type' });

  } catch (err) {
    console.error(err);
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = { getType };
