import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { pool } from './db.js'
import jwt from 'jsonwebtoken'
import { hash } from 'bcrypt'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Initialize test database
const initializeTestDb = async () => {
  const sql = fs.readFileSync(path.resolve(__dirname, '../database.sql'), 'utf8')
  try {
    await pool.query(sql)
    console.log('Test database initialized successfully')
  } catch (err) {
    console.error('Error initializing test database:', err)
  }
}

// Insert a test user
const insertTestUser = async ({ email, password }) => {
  return new Promise((resolve, reject) => {
    hash(password, 10, (err, hashedPassword) => {
      if (err) return reject(err)

      pool.query(
        'INSERT INTO account (email, password) VALUES ($1, $2)',
        [email, hashedPassword],
        (err, result) => {
          if (err) return reject(err)
          console.log('Test user inserted successfully')
          resolve(result)
        }
      )
    })
  })
}

// Generate JWT token
const getToken = (user) => {
  return jwt.sign({ email: user.email }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' })
}

export { initializeTestDb, insertTestUser, getToken }