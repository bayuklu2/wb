import Sequelize from "sequelize";
import dotenv from "dotenv";
import pg from "pg";

dotenv.config()

const db = new Sequelize(process.env.DB_NAME, process.env.DB_USERNAME, process.env.DB_PASSWORD, {
        dialect: "postgres",
        protocol: "postgres",
        timezone: "UTC",
        dialectOptions: {
            useUTC: true
        },
        pool: {
            max: 5,
            min: 0,
            idle: 10000,
            acquire: 30000,
        },
        logging: false,
        dialectModule: pg
    })

export default db