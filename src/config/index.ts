import dotenv from "dotenv";
import path from "path";

dotenv.config({
  path: path.join(process.cwd(), ".env"),
});

const config = {
  port: process.env.PORT || 5000,
  connect_string: process.env.CONNECT_STRING, 
  seceret_token:process.env.SECERET_TOKEN
};

export default config;
