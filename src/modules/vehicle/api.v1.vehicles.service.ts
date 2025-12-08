import { pool } from "../../config/database"

const addVehicle=async(payload:Record<string,unknown>)=>{
    const {vehicle_name,type,registration_number,daily_rent_price,availability_status}=payload
    const result= await pool.query(`
        INSERT INTO vehicles(vehicle_name, type, registration_number, daily_rent_price, availability_status)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id,vehicle_name, type, registration_number, daily_rent_price, availability_status
        `,[vehicle_name,type,registration_number,daily_rent_price,availability_status])
    // console.log(result.rows[0])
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

        // console.log(result.rows)
    return result.rows[0] || null
}

const deleteSingleVehical = async (id: string) => {
  const vehicleId = Number(id);

  //  Check if this vehicle has active bookings
  const bookingCheck = await pool.query(
    `SELECT * FROM bookings 
     WHERE vehicle_id = $1 AND status = 'active'`,
    [vehicleId]
  );

  if (bookingCheck.rows.length > 0) {
    return { success: false, message: "active_booking" };
  }

  //  No active bookings safe to delete
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [vehicleId]
  );

  if (result.rows.length === 0) {
    return { success: false, message: "not_found" };
  }

  return { success: true, data: result.rows[0] };
};

const updateVehicle = async (id: string, vehicleInfo: any) => {
  const query = `
    UPDATE vehicles 
    SET 
      vehicle_name = $1,
      type = $2,
      registration_number = $3,
      daily_rent_price = $4,
      availability_status = $5
    WHERE id = $6
    RETURNING *;
  `;

  const values = [
    vehicleInfo.vehicle_name,
    vehicleInfo.type,
    vehicleInfo.registration_number,
    vehicleInfo.daily_rent_price,
    vehicleInfo.availability_status,
    id
  ];

  const result = await pool.query(query, values);

  // If no vehicle found
  if (result.rows.length === 0) {
    return null;
  }

  return result.rows[0]; // return updated vehicle
};




export const vehiclesService={addVehicle,getingAllVehical,getSingleVehical,deleteSingleVehical,updateVehicle}