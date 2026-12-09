
const path = require('node:path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });

const { Pool } = require('pg');

function requiredEnv(name) {
  const value = process.env[name];
  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(
      `Variable ${name} manquante. Copiez backend/.env.example vers backend/.env et renseignez vos valeurs locales.`,
    );
  }
  return value;
}

const port = Number(process.env.DB_PORT?.trim() || '5432');
if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('DB_PORT doit être un numéro de port valide.');
}

const pool = new Pool({
  host: requiredEnv('DB_HOST'),
  port,
  user: requiredEnv('DB_USER'),
  password: requiredEnv('DB_PASSWORD'),
  database: requiredEnv('DB_DATABASE'),
});

pool.on('connect', () => {
  console.log('Nouvelle connexion PostgreSQL établie.');
});

pool.on('error', (error) => {
  console.error('Erreur PostgreSQL :', error.message);
});

module.exports = pool;
