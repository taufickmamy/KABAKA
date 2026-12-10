const jwt = require('jsonwebtoken');
const crypto = require('node:crypto');
const pool = require('../config/database');

async function authenticateToken(req, res, next) {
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
    const accessToken = match[1];
    const payload = jwt.verify(accessToken, secret);
    if (typeof payload !== 'object' || payload.tokenType !== 'access' || typeof payload.sub !== 'string') {
      return res.status(401).json({
        success: false,
        message: 'Le jeton fourni n’est pas valide.',
      });
    }

    const tokenHash = crypto.createHash('sha256').update(accessToken).digest('hex');
    const revoked = await pool.query(
      `SELECT 1
       FROM revoked_access_tokens
       WHERE token_hash = $1 AND expires_at > CURRENT_TIMESTAMP
       LIMIT 1`,
      [tokenHash],
    );

    if (revoked.rowCount > 0) {
      return res.status(401).json({
        success: false,
        message: 'La session n’est plus valide.',
      });
    }

    req.auth = { userId: payload.sub, tokenHash, tokenExpiresAt: payload.exp };
    return next();
  } catch (error) {
    if (error.name !== 'JsonWebTokenError' && error.name !== 'TokenExpiredError' && error.name !== 'NotBeforeError') {
      console.error('Erreur de vérification du jeton :', error.message);
      return res.status(500).json({
        success: false,
        message: 'Une erreur interne est survenue.',
      });
    }

    return res.status(401).json({
      success: false,
      message: 'Le jeton est invalide ou a expiré.',
    });
  }
}

module.exports = authenticateToken;
