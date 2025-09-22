const jwt = require('jsonwebtoken');

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check if token is provided
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    console.log('Authorization header missing or improperly formatted');
    return res.status(401).json({ msg: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    console.log('Decoded JWT:', decoded); // Debug log

    // Attach user to request
    req.user = decoded;

    // OPTIONAL: If you want to restrict access to HR only
    // if (decoded.role !== 'HR') {
    //   return res.status(403).json({ msg: 'Access forbidden: HR only' });
    // }

    next();
  } catch (err) {
    console.error('Token verification failed:', err.message);
    return res.status(401).json({ msg: 'Invalid or expired token' });
  }
};

module.exports = authenticate;
