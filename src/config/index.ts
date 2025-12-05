import dotenv from 'dotenv'
import path from 'path'
dotenv.config({path:path.join(process.cwd())});

const config={
    port: 5000,
}
export default config