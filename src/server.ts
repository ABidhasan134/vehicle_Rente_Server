import app from "./app"
import config from "./config"
import cron from "node-cron";
import { pool } from "./config/database";

cron.schedule("0 * * * *", async () => {
  await pool.query(`
    UPDATE bookings
    SET status='returned'
    WHERE status='active' 
    AND rent_end_date < NOW();
  `);

  await pool.query(`
    UPDATE vehicles 
    SET availability_status='available'
    WHERE id IN (
      SELECT vehicle_id FROM bookings 
      WHERE status='returned'
    );
  `);
});
app.listen(config.port, () => {
  // console.log(`vahicle listening on port ${config.port}`)
})
