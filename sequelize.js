import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(process.env.DB_CONNECTION_STRING, {
  dialect: "postgres",
  logging: false, // true si querés ver queries en consola
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
});

export default sequelize;
