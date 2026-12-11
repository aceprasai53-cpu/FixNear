import { config } from "dotenv";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;

config({ path: fileURLToPath(new URL("../../.env", import.meta.url)) });

function requiredEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function requiredPort(name) {
  const value = requiredEnv(name);
  const port = Number(value);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(`${name} must be a valid TCP port`);
  }
  return port;
}

export const pool = new Pool({
  host: requiredEnv("DB_HOST"),
  port: requiredPort("DB_PORT"),
  database: requiredEnv("DB_NAME"),
  user: requiredEnv("DB_USER"),
  password: requiredEnv("DB_PASSWORD"),
});
