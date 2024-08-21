import dotenv from "dotenv";

dotenv.config({ path: ".env" });

export const ENVIRONMENT: "test" | "development" | "production" | undefined = process.env.NODE_ENV as "test" | "development" | "production";
export const PORT = process.env.PORT ?? "";

export const CONFIG_POSTGRES = {
    user: process.env.POSTGRES_USER,
    database: process.env.POSTGRES_DB,
    password: process.env.POSTGRES_PASSWORD,
    host: process.env.POSTGRES_HOST || "",
    port: parseInt(process.env.POSTGRES_PORT ?? "0")
};

export const JWT_SECRET = process.env.JWT_SECRET ?? "";
export const EXTERNAL_JWT_SECRET = process.env.EXTERNAL_JWT_SECRET ?? "";

export const AWS_CONFIG = {
    keyId: process.env.AWS_ACCESS_KEY_ID ?? "",
    secretKey: process.env.AWS_SECRET_ACCESS_KEY ?? ""
};