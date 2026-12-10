const jwt = require('jsonwebtoken');

function authenticateToken(req, res, next) {
  const authorization = req.get('authorization') || '';
  const match = authorization.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return res.status(401).json({
      success: false,
      message: 'Un jeton Bearer valide est requis.',
    });
  }

  const secret = process.env.JWT_SECRET;
  if (!secret) {
    return res.status(500).json({
      success: false,
      message: 'La configuration JWT du serveur est incomplète.',
    });
  }

  try {
    const payload = jwt.verify(match[1], secret);
    if (typeof payload !== 'object' || payload.tokenType !== 'access' || typeof payload.sub !== 'string') {
      return res.status(401).json({
        success: false,
        message: 'Le jeton fourni n’est pas valide.',
      });
    }

    req.auth = { userId: payload.sub };
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Le jeton est invalide ou a expiré.',
    });
  }
}

module.exports = authenticateToken;
