export const verifySession = (req, res, next) => {
  const sessionId = req.headers['x-session-id'];
  if (!sessionId) return res.status(401).json({ error: 'No autorizado' });
  req.sessionId = sessionId;
  next();
};
