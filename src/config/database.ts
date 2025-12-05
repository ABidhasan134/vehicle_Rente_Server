import {Pool} from 'pg'
import config from '.'
// creating pool to connect db or db connector
export const pool = new Pool({
    connectionString: config.connect_string,
});

// db init
const dbInit=async()=>{
    // console.log("connection string is here",config.connect_string)
    try{
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users(
            id SERIAL PRIMARY KEY,
            name VARCHAR(50) NOT NULL,
            email VARCHAR(50) UNIQUE NOT NULL,
            password VARCHAR(200) NOT NULL CHECK (LENGTH(password) >= 6),
            phone VARCHAR(50) NOT NULL,
            role VARCHAR(50) NOT NULL
            )
            `)
            console.log('Data base is connceted')
    }
    catch(error: any){
        console.log('database error',error)
    }
}

// dbInit();
export default dbInit;