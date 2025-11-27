const sessions = new Map();

export const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username y password requeridos' });
  }

  const sessionId = Math.random().toString(36).substring(2, 15);
  sessions.set(sessionId, {
    username,
    createdAt: new Date()
  });

  res.status(200).json({
    success: true,
    message: 'Login exitoso',
    sessionId,
    user: { username }
  });
};

export const logout = (req, res) => {
  const { sessionId } = req.body;
  if (sessionId) sessions.delete(sessionId);
  res.json({ success: true, message: 'Logout exitoso' });
};

export const verify = (req, res) => {
  const { sessionId } = req.query;
  if (!sessionId || !sessions.has(sessionId)) {
    return res.status(401).json({ success: false });
  }
  res.json({ success: true });
};
