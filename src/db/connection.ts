import {drizzle} from "drizzle-orm/node-postgres"
import {Pool} from "pg"
import { env } from "../config/env.js"
import * as schema from "./schemas.js"
import {remember} from "@epic-web/remember"


const createPool = () => {
    return new Pool({
        connectionString : env.DATABASE_URL,
    })
}

let client;
if(process.env.NODE_ENV === "production") {
    client = createPool();
}else {
    client = remember('dbPool' , () => createPool())
}

export const db = drizzle({client , schema})


