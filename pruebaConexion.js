import sequelize from "./sequelize.js";

async function test() {
  try {
    await sequelize.authenticate();
    console.log("Conexión a PostgreSQL (Supabase) exitosa!");
  } catch (err) {
    console.error("Error de conexión:", err);
  }
}

test();
