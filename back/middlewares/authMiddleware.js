import jwt from 'jsonwebtoken';

const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Authentication failedd' });
  }
  const token = authHeader.split(' ')[1];
  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY || '');
    req.body = { userId: (decodedToken).userId };
    next();
  } catch (error) {
    console.error('Error authenticating token:', error);
    res.status(401).json({ message: 'Authentication failedd' });
  }
};

export default authenticate;