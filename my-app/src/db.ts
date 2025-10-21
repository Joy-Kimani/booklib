import sql from 'mssql'
import dotenv from 'dotenv'

dotenv.config()

const dbConfig: sql.config = {
  user: process.env.DB_USER || 'sa',
  password: process.env.DB_PASSWORD || 'YourStrong!Passw0rd',
  server: process.env.DB_SERVER || 'localhost',
  database: process.env.DB_DATABASE || 'BookLibrary',
  options: {
    encrypt: false,
    trustServerCertificate: true,
  },
}
//function to connect
export async function connectDB() {
  try {
    const poolConnection = await sql.connect(dbConfig)
    console.log(`Connected to SQL Server database: ${dbConfig.database} on ${dbConfig.server}`)
    return poolConnection
  } catch (err) {
    console.error('Database connection failed:', err)
    throw err
  }
}
