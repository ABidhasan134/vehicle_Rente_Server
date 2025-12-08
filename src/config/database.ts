import { Pool } from "pg";
import config from ".";
// creating pool to connect db or db connector
export const pool = new Pool({
  connectionString: config.connect_string,
});

// db init
const dbInit = async () => {
  // console.log("connection string is here",config.connect_string)
  try {
    await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(50) UNIQUE NOT NULL,
            password VARCHAR(200) NOT NULL CHECK (LENGTH(password) >= 6),
            phone VARCHAR(50) NOT NULL,
            role VARCHAR(50) NOT NULL
            )
            `);
    // console.log("Data base is connceted");
    await pool.query(`
            CREATE TABLE IF NOT EXISTS Vehicles (
            id SERIAL PRIMARY KEY,
            vehicle_name VARCHAR(50) NOT NULL,
            type VARCHAR(10) NOT NULL CHECK (type IN ('car', 'bike', 'van', 'SUV')),
            registration_number VARCHAR(50) UNIQUE NOT NULL,
            daily_rent_price NUMERIC(10, 2) NOT NULL CHECK (daily_rent_price > 0),
            availability_status VARCHAR(10) NOT NULL CHECK (availability_status IN ('available', 'booked'))
);
            `);
            await pool.query(`
            CREATE TABLE IF NOT EXISTS bookings (
            id SERIAL PRIMARY KEY,
            customer_id INT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
            vehicle_id INT NOT NULL REFERENCES vehicles(id) ON DELETE CASCADE,
            rent_start_date DATE NOT NULL,
            rent_end_date DATE NOT NULL,
            total_price NUMERIC(10, 2) NOT NULL CHECK (total_price > 0),
            status VARCHAR(10) NOT NULL CHECK (status IN ('active', 'cancelled', 'returned')),
            CHECK (rent_end_date > rent_start_date)
    );
`);

  } catch (error: any) {
    // console.log("database error", error);
     throw new Error("Database initialization failed: ", error.message);
  }
};

// dbInit();
export default dbInit;
