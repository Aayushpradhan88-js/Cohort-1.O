import dotenv from "dotenv"
dotenv.config()
import { Sequelize } from "sequelize"
import { env } from "../shared/env.js"

const dbConnection = env.DATABASE_URL
if (!dbConnection) {
    throw new Error("DATABASE_URL is not defined in .env")
}

const sequelize = new Sequelize(dbConnection, {
    dialect: "postgres",
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false,
        },
    },
    logging: false,
})

export default sequelize