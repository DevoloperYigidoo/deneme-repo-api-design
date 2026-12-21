import dotenv from "dotenv"
import {z} from "zod"

const node_env = process.env.NODE_ENV ?? "dev"


if(node_env === "production") {
    dotenv.config();
}else if (node_env === "dev") {
    dotenv.config({path:".env.development" , override:true})
}else{
    dotenv.config({path:".env.test" , override:true})
}


const envSchema = z.object({
    NODE_ENV: z.enum(["dev" , "test" , "production"]).default("dev"),

    PORT: z.coerce.number().positive().int().default(4000),

    DATABASE_URL:z.string().startsWith("postgresql"),

    JWT_SECRET:z.string().min(32 , "Must be 32 char"),

    JWT_EXPIRES_IN:z.string().default('7d'),

    BCRYPT_ROUNDS:z.coerce.number().int().min(10).max(20).default(12),

})

const envData = envSchema.safeParse(process.env);

if(!envData.success) {
    console.log("INVALID ENV ARGS");
    const err = envData.error.issues;

    err.forEach((e) => {
        const path = e.path.join(".")
        console.error(`${path}: ${e.message}`);
    })

    process.exit(1);

}

const env = envData.data


export {env};