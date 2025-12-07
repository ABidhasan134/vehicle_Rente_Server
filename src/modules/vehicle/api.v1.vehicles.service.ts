import { pool } from "../../config/database"

const addVehicle=async(payload:Record<string,unknown>)=>{
    const {vehicle_name,type,registration_number,daily_rent_price,availability_status}=payload
    const result= await pool.query(`
        INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id,vehicle_name, type, registration_number, daily_rent_price, availability_status
        `,[vehicle_name,type,registration_number,daily_rent_price,availability_status])
    console.log(result.rows[0])
    return result.rows[0]
}

const getingAllVehical=async()=>{
    const result= await pool.query(`
        SELECT * FROM vehicles
        `)
        return result.rows
}

const getSingleVehical=async(id:string)=>{
   const result = await pool.query(`
   SELECT * FROM vehicles WHERE id=$1
`, [Number(id)]);

        console.log(result.rows)
    return result.rows[0] || null
}

const deleteSingleVehical = async (id: string) => {
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [Number(id)]
  );
  return result.rows[0] || null;
};


export const vehiclesService={addVehicle,getingAllVehical,getSingleVehical,deleteSingleVehical}