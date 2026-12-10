const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');

const PASSWORD_HASH_ROUNDS = 12;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getJwtSecret() {
  if (!process.env.JWT_SECRET) {
    const error = new Error('JWT_SECRET is not configured.');
    error.code = 'JWT_CONFIG';
    throw error;
  }

  return process.env.JWT_SECRET;
}

function createAccessToken(userId) {
  return jwt.sign(
    { tokenType: 'access' },
    getJwtSecret(),
    {
      subject: String(userId),
      expiresIn: process.env.JWT_EXPIRES_IN || '15m',
    },
  );
}

function formatUser(row) {
  return {
    id: row.id,
    firstName: row.first_name,
    lastName: row.last_name,
    email: row.email,
    phone: row.phone,
    profileImage: row.profile_image,
    createdAt: row.created_at,
  };
}

function sendServerError(res, error) {
  console.error('Erreur d’authentification :', error.message);
  return res.status(500).json({
    success: false,
    message: error.code === 'JWT_CONFIG'
      ? 'La configuration JWT du serveur est incomplète.'
      : 'Une erreur interne est survenue.',
  });
}

async function register(req, res) {
  const body = req.body || {};
  const firstName = typeof body.firstName === 'string' ? body.firstName.trim() : '';
  const lastName = typeof body.lastName === 'string' ? body.lastName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = body.password;
  const phone = body.phone == null ? null : body.phone;

  if (!firstName || !lastName || !email || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Le prénom, le nom, l’e-mail et le mot de passe sont obligatoires.',
    });
  }

  if (firstName.length > 100 || lastName.length > 100 || email.length > 150 || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Les informations fournies ne sont pas valides.',
    });
  }

  const passwordLength = Buffer.byteLength(password, 'utf8');
  if (passwordLength < 8 || passwordLength > 72) {
    return res.status(400).json({
      success: false,
      message: 'Le mot de passe doit contenir entre 8 et 72 octets.',
    });
  }

  if (phone !== null && (typeof phone !== 'string' || phone.trim().length > 20)) {
    return res.status(400).json({
      success: false,
      message: 'Le numéro de téléphone n’est pas valide.',
    });
  }

  try {
    getJwtSecret();
    const passwordHash = await bcrypt.hash(password, PASSWORD_HASH_ROUNDS);
    const result = await pool.query(
      `INSERT INTO users (first_name, last_name, email, password, phone)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, first_name, last_name, email, phone, profile_image, created_at`,
      [firstName, lastName, email, passwordHash, phone === null ? null : phone.trim()],
    );
    const user = formatUser(result.rows[0]);

    return res.status(201).json({
      success: true,
      message: 'Compte créé avec succès.',
      user,
      accessToken: createAccessToken(user.id),
    });
  } catch (error) {
    if (error.code === '23505') {
      return res.status(409).json({
        success: false,
        message: 'Un compte avec cet e-mail existe déjà.',
      });
    }

    return sendServerError(res, error);
  }
}

async function login(req, res) {
  const body = req.body || {};
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const password = body.password;

  if (!email || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'L’e-mail et le mot de passe sont obligatoires.',
    });
  }

  if (email.length > 150 || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({
      success: false,
      message: 'Les identifiants sont invalides.',
    });
  }

  try {
    getJwtSecret();
    const result = await pool.query(
      `SELECT id, first_name, last_name, email, password, phone, profile_image, created_at
       FROM users
       WHERE email = $1
       LIMIT 1`,
      [email],
    );
    const row = result.rows[0];

    if (!row || !(await bcrypt.compare(password, row.password))) {
      return res.status(401).json({
        success: false,
        message: 'E-mail ou mot de passe incorrect.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Connexion réussie.',
      user: formatUser(row),
      accessToken: createAccessToken(row.id),
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}

async function getCurrentUser(req, res) {
  try {
    const result = await pool.query(
      `SELECT id, first_name, last_name, email, phone, profile_image, created_at
       FROM users
       WHERE id = $1
       LIMIT 1`,
      [req.auth.userId],
    );

    if (!result.rows[0]) {
      return res.status(401).json({
        success: false,
        message: 'La session n’est plus valide.',
      });
    }

    return res.status(200).json({
      success: true,
      user: formatUser(result.rows[0]),
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}

async function logout(req, res) {
  try {
    await pool.query(
      `WITH expired_tokens AS (
         DELETE FROM revoked_access_tokens
         WHERE expires_at <= CURRENT_TIMESTAMP
       )
       INSERT INTO revoked_access_tokens (token_hash, expires_at)
       VALUES ($1, to_timestamp($2))
       ON CONFLICT (token_hash) DO NOTHING`,
      [req.auth.tokenHash, req.auth.tokenExpiresAt],
    );

    return res.status(200).json({
      success: true,
      message: 'Déconnexion réussie.',
    });
  } catch (error) {
    return sendServerError(res, error);
  }
}

module.exports = {
  getCurrentUser,
  login,
  logout,
  register,
};
