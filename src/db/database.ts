import { config } from "dotenv";
import { drizzle } from "drizzle-orm/postgres-js";
import postgress from "postgres"
import * as schema from "./schema.js";

config();

const DATABASE_URL = process.env.DATABASE_URL;

if( !DATABASE_URL ) throw new Error("DB URL not found");

const client = postgress(DATABASE_URL);


export const db = drizzle(client, {schema})

export { client, schema };
